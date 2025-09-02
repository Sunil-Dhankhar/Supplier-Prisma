import mariadb, { Pool, PoolConnection } from "mariadb";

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
    if (Array.isArray(res)) {
      return res as T[];
    }
    return [] as T[];
  } finally {
    if (conn) conn.release();
  }
}
