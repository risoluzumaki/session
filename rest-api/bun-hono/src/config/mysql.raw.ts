import * as mysql from "mysql2/promise";

const mysqlPool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  port: parseInt(process.env.MYSQL_PORT || "3306"),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

setTimeout(async () => {
  try {
    const conn = await mysqlPool.getConnection();
    console.log("✅ Connected to MySQL");
    conn.release();
  } catch (error) {
    console.error("❌ Failed connecting to MySQL:", error);
  }
}, 1500);

export default mysqlPool;