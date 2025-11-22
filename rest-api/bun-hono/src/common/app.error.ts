import { StatusCode } from "hono/utils/http-status";

export default class AppError extends Error {
  public readonly statusCode: StatusCode;

  constructor(message: string, statusCode: StatusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}