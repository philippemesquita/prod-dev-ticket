import type { FastifyInstance } from "fastify";
import {
  createTicketController,
  listTicketsController,
  deleteTicketController,
  assignTicketController,
  updateTicketController,
} from "@/controllers/ticket-controller";
import { authMiddleware } from "@/middlewares/auth-middleware";
import { verifyRole } from "@/middlewares/verifyRole-middleware";

export async function ticketRoutes(app: FastifyInstance) {
  app.post("/tickets", { preHandler: authMiddleware }, createTicketController);
  app.get(
    "/tickets",
    { preHandler: [authMiddleware, verifyRole(["ADMIN", "TECHNICIAN"])] },
    listTicketsController,
  );
  app.patch("/tickets/:id", { preHandler: [authMiddleware, verifyRole(["ADMIN"])] }, updateTicketController);
  app.delete("/tickets/:id", { preHandler: [authMiddleware, verifyRole(["ADMIN"])] }, deleteTicketController);
  app.patch(
    "/tickets/:id/assign",
    { preHandler: [authMiddleware, verifyRole(["ADMIN", "TECHNICIAN"])] },
    assignTicketController,
  );
}
