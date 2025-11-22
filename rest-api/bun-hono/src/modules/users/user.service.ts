import AppError from "../../common/app.error";
import User from "./user";
import UserRepository from "./user.repository";
import { createSession, getUserIdFromSession } from "../../lib/session.store";

export default class UserService {

  constructor(private userRepository: UserRepository) {}

  async createUser(username: string, email: string, password: string){
    try{
      const userExist = await this.userRepository.findByEmail(email)
      if(userExist){
        throw new AppError("User already exists", 409)
      }
      await this.userRepository.create(username, email, password)
    } catch (error: any){
      throw new Error("Something went wron on createUser")
    }
  }

  async loginUser(email: string, password: string): Promise<string> {
    try {
      const user = await this.userRepository.findByEmail(email)
      if(!user){
        throw new AppError("User not found", 404)
      }
      if(user.password !== password){
        throw new AppError("Invalid password", 401)
      }

      const sessionId = createSession(user.id);

      return sessionId;

    } catch (error: any){
      throw new Error("Something went wrong on loginUser")
    }
  }

  async getProfileUser(sessionId: string): Promise<Partial<User>> {
    try {
      const userId = getUserIdFromSession(sessionId)
      if (!userId) {
        throw new AppError("Invalid session", 401)
      }

      const user = await this.userRepository.findById(userId)
      if (!user) {
        throw new AppError("User not found", 404)
      }

      return {
        id: user.id,
        username: user.username,
        email: user.email
      }
    } catch (error) {
      throw new Error("Something went wrong on getProfileUser")
    }
  }

}