import { Context, Hono } from "hono";
import errorMiddleware from "../middleware/error.middleware";
import {cors} from "hono/cors"
import { logger } from "hono/logger";

function bootstrapp(){

  const app = new Hono()
  app.onError(errorMiddleware)

  // GLOBAL MIDDLEWARE
  app.use(cors())
  app.use(logger())

  return app
}

export default bootstrapp;