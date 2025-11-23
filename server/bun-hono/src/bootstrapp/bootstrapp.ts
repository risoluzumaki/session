import { Hono } from "hono";
import errorMiddleware from "../middleware/error.middleware";
import {cors} from "hono/cors"
import { logger } from "hono/logger";
import mysqlPool from "../config/mysql.raw";

import userRoutes from "../routes/user.route";
import authRoutes from "../routes/auth.route";

import MySQLUserRepository from "../repository/raw/mysql.user";
import UserController from "../modules/users/user.controller";
import UserService from "../modules/users/user.service";

function bootstrapp(){

  const app = new Hono()
  app.onError(errorMiddleware)

  // GLOBAL MIDDLEWARE
  app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type"]
  }))
  app.use(logger())


  // WIRING DEPEND
  const userRepo = new MySQLUserRepository(mysqlPool)
  const userService = new UserService(userRepo)
  const userController = new UserController(userService)

  // WIRING ROUTES
  authRoutes(app, userController)
  userRoutes(app, userController)

  return app
}

export default bootstrapp;