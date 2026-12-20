import type { FastifyRequest, FastifyReply } from "fastify";
import {
  createTicketService,
  listTicketsService,
  deleteTicketService,
  assignTicketService,
  updateTicketService,
} from "@/services/ticket-service";
import { createTicketSchema, updateTicketSchema } from "@/schemas/ticket-schema";
import { idParamsSchema } from "@/schemas/global-schema";
import { technicianIdSchema } from "@/schemas/user-schema";

export async function createTicketController(request: FastifyRequest, reply: FastifyReply) {
  const authorId = request.user.id;
  const { title, description, status, categoryId, technicianId } = createTicketSchema.parse(request.body);

  const ticket = await createTicketService(authorId, {
    title,
    description,
    status,
    categoryId,
    technicianId,
  });

  return reply.status(201).send({
    message: "Ticket criado com sucesso",
    ticket,
  });
}

export async function listTicketsController(request: FastifyRequest, reply: FastifyReply) {
  const tickets = await listTicketsService();

  return reply.status(200).send(tickets);
}

export async function updateTicketController(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamsSchema.parse(request.params);
  const { title, description, status, authorId, categoryId, technicianId } = updateTicketSchema.parse(
    request.body,
  );

  const updatedTicket = await updateTicketService(id, {
    title,
    description,
    status,
    authorId,
    categoryId,
    technicianId,
  });

  return reply.status(200).send({
    message: "Ticket atualizado com sucesso",
    updatedTicket,
  });
}

export async function deleteTicketController(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamsSchema.parse(request.params);
  const ticket = await deleteTicketService(id);

  return reply.status(200).send({
    message: "Ticket apagado com sucesso",
    ticket,
  });
}

export async function assignTicketController(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamsSchema.parse(request.params);
  const { technicianId } = technicianIdSchema.parse(request.body);

  const ticket = await assignTicketService(id, technicianId);

  return reply.status(200).send({
    message: "Ticket atualizado",
    ticket,
  });
}
