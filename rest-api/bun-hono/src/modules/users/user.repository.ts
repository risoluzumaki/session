import User from "./user"

export default interface UserRepository {
  create (username: string, email: string, password: string) : Promise<void>
  findByEmail (email: string) : Promise<User | null>
  findById (id: string) : Promise<User | null>

}