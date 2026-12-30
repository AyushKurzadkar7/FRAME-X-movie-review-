
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'frame_x',
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true,
  ssl: undefined,
  allowPublicKeyRetrieval: true
});

export default pool;
