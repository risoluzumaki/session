import { Context, Next } from "hono";
import { getCookie } from "hono/cookie";

export default async function authMiddleware(ctx: Context, next: Next ){
  const sessionId = getCookie(ctx, "session_id")
  if(!sessionId){
    return ctx.json({message: "Unauthorized"}, 401)
  }
  
  ctx.set("sessionId", sessionId)
  await next()
}