import { Pool } from "mysql2/promise";
import UserRepository from "../../modules/users/user.repository";
import User from "../../modules/users/user";

export default class MySQLUserRepository implements UserRepository {
  constructor(private pool: Pool) {}

  async create(username: string, email: string, password: string): Promise<void> {
    try {
      await this.pool.query(
        `INSERT INTO users (username, email, password) VALUES (?, ?, ?)`,
        [username, email, password]
      );
    } catch (err) {
      console.error("MySQL create error:", err);
      throw err;
    }
  }

  async findByEmail(email: string): Promise<User | null> {
    try {
      const [rows] = await this.pool.query(
        `SELECT id, username, email, password FROM users WHERE email = ? LIMIT 1`,
        [email]
      );

      const user = (rows as any)[0];
      return user ?? null;
    } catch (err) {
      console.error("MySQL findByEmail error:", err);
      throw err;
    }
  }

  async findById(id: string): Promise<User | null> {
    try {
      const [rows] = await this.pool.query(
        `SELECT id, username, email FROM users WHERE id = ?`,
        [id]
      );
      const user = (rows as any)[0];
      return user ?? null;
    } catch (err) {
      console.error("MySQL findById error:", err);
      throw err;
    }
  }
}
