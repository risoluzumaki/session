import { Context } from "hono";
import AppError from "../common/app.error";
import { StatusCode } from "hono/utils/http-status";

export default function errorMiddleware(err: Error, ctx: Context){
  let message = "Internal Server Error"
  let statusCode : StatusCode = 500

  if(err instanceof AppError){
    message = err.message
    statusCode = err.statusCode
  }

  ctx.status(statusCode)
  return ctx.json({message})
}