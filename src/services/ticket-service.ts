import { prisma } from "@/lib/prisma";
import type { CreateTicketDTO, UpdateTicketDTO } from "@/schemas/ticket-schema";
import { AppError } from "@/utils/AppError";

export async function createTicketService(authorId: string, data: CreateTicketDTO) {
  const categoryExists = await prisma.category.findUnique({
    where: { id: data.categoryId },
  });

  if (!categoryExists) {
    throw new AppError("Categoria não encontrada", 404);
  }

  if (data.technicianId) {
    const technicianExists = await prisma.user.findFirst({
      where: {
        id: data.technicianId,
        role: "TECHNICIAN",
      },
    });

    if (!technicianExists) {
      throw new AppError("Técnico não encontrado", 404);
    }
  }

  const ticket = {
    title: data.title,
    description: data.description,
    status: data.status,
    authorId: authorId,
    categoryId: data.categoryId,
    ...(data.technicianId !== undefined && { technicianId: data.technicianId }),
  };

  return await prisma.ticket.create({
    data: ticket,
  });
}

export async function listTicketsService() {
  const tickets = await prisma.ticket.findMany();

  if (tickets.length === 0) {
    throw new AppError("Nenhuma ticket encontrado", 404);
  }

  return tickets;
}

export async function updateTicketService(ticketId: string, data: UpdateTicketDTO) {
  const ticket = await prisma.ticket.findUnique({
    where: {
      id: ticketId,
    },
  });

  if (!ticket) {
    throw new AppError("Ticket não encontrado", 404);
  }

  if (data.categoryId) {
    const categoryExists = await prisma.category.findUnique({
      where: {
        id: data.categoryId,
      },
    });

    if (!categoryExists) {
      throw new AppError("Categoria não encontrada", 404);
    }
  }

  if (data.technicianId) {
    const technicianExists = await prisma.user.findFirst({
      where: {
        id: data.technicianId,
      },
    });

    if (!technicianExists) {
      throw new AppError("Técnico não encontrado", 404);
    }
  }

  const updatedTicket = {
    ...(data.title !== undefined && { title: data.title }),
    ...(data.description !== undefined && { description: data.description }),
    ...(data.status !== undefined && { status: data.status }),
    ...(data.categoryId !== undefined && { categoryId: data.categoryId }),
    ...(data.authorId !== undefined && { authorId: data.authorId }),
    ...(data.technicianId !== undefined && { technicianId: data.technicianId }),
  };

  return await prisma.ticket.update({
    where: {
      id: ticketId,
    },
    data: updatedTicket,
  });
}

export async function deleteTicketService(ticketId: string) {
  const ticket = await prisma.ticket.findUnique({
    where: {
      id: ticketId,
    },
  });

  if (!ticket) {
    throw new AppError("Nenhuma ticket encontrado", 404);
  }

  return await prisma.ticket.delete({
    where: {
      id: ticketId,
    },
  });
}

export async function assignTicketService(ticketId: string, technicianId: string) {
  const ticket = await prisma.ticket.findUnique({
    where: {
      id: ticketId,
    },
  });

  if (!ticket) {
    throw new AppError("Ticket não encontrado", 404);
  }

  const technicianExists = await prisma.user.findFirst({
    where: {
      id: technicianId,
    },
  });

  if (!technicianExists) {
    throw new AppError("Técnico não encontrado", 404);
  }

  if (ticket.technicianId) {
    throw new AppError("Esse ticket já está em atendimento por outro técnico", 400);
  }

  const updatedTicket = await prisma.ticket.update({
    where: {
      id: ticketId,
    },
    data: {
      technicianId: technicianId,
      status: "IN_PROGRESS",
    },
  });

  return updatedTicket;
}
