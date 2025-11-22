import UserService from "./user.service";
import { Context } from "hono";
import { setCookie } from "hono/cookie";

export default class UserController {
  constructor(private userService: UserService) {}

  async RegisterUser(ctx: Context) {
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

  async LoginUser(ctx: Context) {
    const { email, password } = await ctx.req.json();

    const sessionId = await this.userService.loginUser(email, password);

    setCookie(ctx, "session_id", sessionId, {
      httpOnly: true,
      secure: true,
      sameSite: "Strict",
      path: "/",
    });

    return ctx.json({ message: "Logged in" });
  }

  async GetProfileUser(ctx: Context) {
    const { sessionId } = await ctx.req.json();
  }
}