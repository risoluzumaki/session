import * as mysql from "mysql2/promise";

const isDocker = process.env.DOCKER_ENV === "true";
console.log(isDocker);

const mysqlPool = mysql.createPool({
  host:isDocker ? process.env.MYSQL_HOST_COMPOSE : process.env.MYSQL_HOST_LOCAL,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  port: parseInt(process.env.MYSQL_PORT || "3306"),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// setTimeout(async () => {
//   try {
//     const conn = await mysqlPool.getConnection();
//     console.log("✅ Connected to MySQL");
//     conn.release();
//   } catch (error) {
//     console.error("❌ Failed connecting to MySQL:", error);
//   }
// }, 5000);

async function waitForMySQL(pool: any, retries = 10, delay = 2000) {
  for (let i = 0; i < retries; i++) {
    try {
      const conn = await pool.getConnection();
      console.log("✅ Connected to MySQL");
      conn.release();
      return;
    } catch (err) {
      console.log(`Waiting for MySQL... (${i + 1}/${retries})`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
  throw new Error("❌ Failed connecting to MySQL after retries");
}

waitForMySQL(mysqlPool);


export default mysqlPool;