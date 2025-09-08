/* import mariadb, { Pool, PoolConnection } from "mariadb";

let pool: Pool;

if (!pool) {
  pool = mariadb.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    connectionLimit: 5,
  });
}

export async function query<T = any>(
  sql: string,
  values?: any[]
): Promise<T[]> {
  let conn: PoolConnection | undefined;
  try {
    conn = await pool.getConnection();
    const res = await conn.query(sql, values);
    if (Array.isArray(res)) return res as T[];
    return [] as T[];
  } finally {
    if (conn) conn.release();
  }
}

// Function to create tables if they don't exist
export async function createTables() {
  let conn: PoolConnection | undefined;
  try {
    conn = await pool.getConnection();

    await conn.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT(11) NOT NULL AUTO_INCREMENT,
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        email VARCHAR(255),
        role INT(11) NOT NULL,
        PRIMARY KEY (id)
      )
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INT(11) NOT NULL AUTO_INCREMENT,
        userid INT(11) NOT NULL,
        status ENUM('present','absent') NOT NULL,
        extra FLOAT DEFAULT NULL,
        less FLOAT DEFAULT NULL,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        FOREIGN KEY (userid) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    await conn.query(`
          CREATE TABLE IF NOT EXISTS suppliers (
          id INT(11) NOT NULL AUTO_INCREMENT,
          fname VARCHAR(100),
          lname VARCHAR(100),
          email VARCHAR(100),
          phone longtext,
          com_address VARCHAR(255),
          website VARCHAR(255),
          country VARCHAR(100),
          vendor_type VARCHAR(100),
          legal_source VARCHAR(100),
          products longtext,
          tax_id VARCHAR(100),
          certified longtext,
          since varchar(100),
          created_on DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (id)
        )
    `);

    await conn.query(`
        CREATE TABLE IF NOT EXISTS roles (
          id INT(11) NOT NULL AUTO_INCREMENT,
          role ENUM('admin','user','manager') NOT NULL,
          PRIMARY KEY (id)
        )
    `);

    console.log("Tables created or already exist.");
  } catch (err) {
    console.error("Error creating tables:", err);
  } finally {
    if (conn) conn.release();
  }
}
 */