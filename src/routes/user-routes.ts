import type { FastifyInstance } from "fastify";
import {
  createUserController,
  profileController,
  listAllUsersController,
  updateUserController,
  deleteUserController,
} from "@/controllers/user-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { verifyRole } from "@/middlewares/verifyRole-middleware";

export async function userRoutes(app: FastifyInstance) {
  app.post("/users", createUserController);
  app.get("/users/me", { preHandler: authMiddleware }, profileController);
  app.get("/users", { preHandler: [authMiddleware, verifyRole(["ADMIN"])] }, listAllUsersController);
  app.patch("/users/:id", { preHandler: [authMiddleware, verifyRole(["ADMIN"])] }, updateUserController);
  app.delete("/users/:id", { preHandler: [authMiddleware, verifyRole(["ADMIN"])] }, deleteUserController);
}
