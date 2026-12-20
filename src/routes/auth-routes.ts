import type { FastifyInstance } from "fastify";
import { logiController } from "@/controllers/auth-controller";

export async function authRoutes(app: FastifyInstance) {
  app.post("/auth/login", logiController);
}
