import type { FastifyInstance } from "fastify";
import {
  createCategoryController,
  listCategoriesController,
  updateCategoryController,
  deleteCategoryController,
} from "@/controllers/category-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { verifyRole } from "@/middlewares/verifyRole-middleware";

export async function categoryRoutes(app: FastifyInstance) {
  app.post("/category", { preHandler: [authMiddleware, verifyRole(["ADMIN"])] }, createCategoryController);
  app.get("/category", { preHandler: authMiddleware }, listCategoriesController);
  app.put("/category/:id", { preHandler: [authMiddleware, verifyRole(["ADMIN"])] }, updateCategoryController);
  app.delete("/category/:id", { preHandler: authMiddleware }, deleteCategoryController);
}
