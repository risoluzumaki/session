import authMiddleware from "../middleware/auth.middleware";
import { Hono } from "hono";
import UserController from "../modules/users/user.controller";

export default function userRoutes(app: Hono, userController: UserController) {
  const userRoutes = app.basePath("/api/v1/");
  userRoutes.use("*",authMiddleware);
  userRoutes.get("/users/profile", userController.getProfileUser.bind(userController));
}