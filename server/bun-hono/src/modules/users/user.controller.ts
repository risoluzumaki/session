import UserService from "./user.service";
import { Context } from "hono";
import { setCookie } from "hono/cookie";
import { getCookie } from "hono/cookie";

export default class UserController {
  constructor(private userService: UserService) {}

  async registerUser(ctx: Context) {
    const { username, email, password } = await ctx.req.json();
    if (!username || !email || !password) {
      return ctx.json({ message: "Missing required fields" }, 400);
    }
    try {
      await this.userService.createUser(username, email, password);
      return ctx.json({ message: "User created successfully" }, 201);
    } catch (error: any) {
      throw error;
    }
  }

  async loginUser(ctx: Context) {
    const { email, password } = await ctx.req.json();

    const sessionId = await this.userService.loginUser(email, password);

    setCookie(ctx, "session_id", sessionId, {
      httpOnly: true,
      secure: false,
      sameSite: "None",
      path: "/",
    });

    return ctx.json({ message: "Logged in" });
  }

  async getProfileUser(ctx: Context) {
    const  sessionId  = getCookie(ctx , "session_id");
    if(!sessionId){
      ctx.status(401)
      return ctx.json({message: "Unuthorized"})
    }

    try {
      const user = await this.userService.getProfileUser(sessionId)
      ctx.status(200)
      return ctx.json({
        id: user.id,
        username: user.username,
        email: user.email
      })
    } catch (error : any ){
      throw error
    }

  }
}