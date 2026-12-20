import type { FastifyInstance } from "fastify";
import { userRoutes } from "./user-routes";
import { authRoutes } from "./auth-routes";
import { categoryRoutes } from "./category-routes";
import { ticketRoutes } from "./ticket-routes";

export async function mainRoutes(app: FastifyInstance) {
  app.register(userRoutes);
  app.register(authRoutes);
  app.register(categoryRoutes);
  app.register(ticketRoutes);
}
