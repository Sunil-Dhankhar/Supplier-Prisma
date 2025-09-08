const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt')
require('dotenv').config(); // Load environment variables

const lockFilePath = path.resolve(__dirname, '../.cache/.tables_created.lock');
if (!fs.existsSync(path.dirname(lockFilePath))) { //check if chche folder not exist then create chach folder 
  fs.mkdirSync(path.dirname(lockFilePath), { recursive: true });
}


async function createTables() {
  const dbUrl = process.env.DATABASE_URL;
  const dbName = process.env.DB_NAME;

  if (!dbUrl || !dbName) {
    throw new Error(' DATABASE_URL or DB_NAME not found in .env file');
  }

  const parsed = new URL(dbUrl);

  // Step 1: Create connection without DB
  const connection = await mysql.createConnection({
    host: parsed.hostname,
    user: parsed.username,
    password: parsed.password,
    port: parsed.port || 3306,
    multipleStatements: true,
  });

  // Step 2: Ensure database exists
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  console.log(` Database "${dbName}" ensured.`);

  // Step 3: Use the database
  await connection.changeUser({ database: dbName });

  // Step 4: Lock file check + verify tables
  if (fs.existsSync(lockFilePath)) {
    try {
      const [tables] = await connection.query("SHOW TABLES LIKE 'users'");
      if (tables.length > 0) {
        console.log('Lock file exists and tables found. Skipping creation.');
        await connection.end();
        return;
      } else {
        console.log(' Lock file exists but tables not found. Deleting lock file...');
        fs.unlinkSync(lockFilePath);
      }
    } catch (err) {
      console.error('❌ Error verifying tables:', err);
      await connection.end();
      return;
    }
  }

  // Step 5: Create tables
  await connection.query(`
    CREATE TABLE users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE,
      role INT NOT NULL,
      FOREIGN KEY (role) REFERENCES roles(id)
    );
  `);

   await connection.query(`
    CREATE TABLE roles (
      id INT AUTO_INCREMENT PRIMARY KEY,
      role ENUM('admin', 'user', 'manager') UNIQUE NOT NULL
    );
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS attendance (
      id INT(11) NOT NULL AUTO_INCREMENT,
      userid INT(11) NOT NULL,
      status ENUM('PRESENT','ABSENT') NOT NULL,
      extra FLOAT DEFAULT NULL,
      less FLOAT DEFAULT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      FOREIGN KEY (userid) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  await connection.query(`
    CREATE TABLE IF NOT EXISTS suppliers (
      id INT(11) NOT NULL AUTO_INCREMENT,
      fname VARCHAR(100),
      lname VARCHAR(100),
      email VARCHAR(100),
      phone LONGTEXT,
      com_address VARCHAR(255),
      website VARCHAR(255),
      country VARCHAR(100),
      vendor_type VARCHAR(100),
      legal_source VARCHAR(100),
      products LONGTEXT,
      tax_id VARCHAR(100),
      certified LONGTEXT,
      since VARCHAR(100),
      created_on DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id)
    );
  `);

 

  console.log(' Tables created successfully.');

  // Step 6: Insert roles
  const [roles] = await connection.query('SELECT COUNT(*) as count FROM roles');
  if (roles[0].count === 0) {
    await connection.query(`
      INSERT INTO roles (id, role) VALUES
      (1, 'admin'),
      (2, 'user'),
      (3, 'manager');
    `);
    // console.log(' Default roles inserted.');
  } else {
    // console.log(' Roles already exist, skipping insert.');
  }

  // Step 7: Insert admin user
  const [users] = await connection.query(`SELECT COUNT(*) as count FROM users WHERE username='admin'`);
  if (users[0].count === 0) {
    const Hash = await bcrypt.hash('admin', 10);
    await connection.query(
      `INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)`,
      ['admin', Hash, 'admin@gmail.com', 1]
    );
    // console.log(' Default user inserted.');
  } else {
    // console.log(' User already exists, skipping insert.');
  }

  await connection.end();

  // Step 8: Create lock file
  fs.writeFileSync(lockFilePath, 'created');
  console.log('Lock file created. Setup complete.');
}

module.exports = { createTables };

if (require.main === module) {
  createTables().catch(err => {
    console.error('❌ Error during setup:', err);
    process.exit(1);
  });
}
