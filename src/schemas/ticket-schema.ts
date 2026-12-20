import { z } from "zod";

export const createTicketSchema = z.object({
  title: z.string("Título é obrigatorio").min(3, "Título deve ter no mínimo 3 caracteres"),
  description: z.string().min(1, "Descrição é obrigatória"),
  status: z
    .enum(["OPEN", "IN_PROGRESS", "CLOSED"], { error: "Status deve ser OPEN, IN_PROGRESS ou CLOSED" })
    .default("OPEN"),
  technicianId: z.uuid("ID do técnico inválido").optional(),
  categoryId: z.uuid("Categoria é obrigatória"),
});

export type CreateTicketDTO = z.infer<typeof createTicketSchema>;

export const updateTicketSchema = z.object({
  title: z.string("Título é obrigatorio").min(3, "Título deve ter no mínimo 3 caracteres").optional(),
  description: z.string().min(1, "Descrição é obrigatória").optional(),
  status: z
    .enum(["OPEN", "IN_PROGRESS", "CLOSED"], { error: "Status deve ser OPEN, IN_PROGRESS ou CLOSED" })
    .optional(),
  authorId: z.uuid("ID do autor inválido").optional(),
  technicianId: z.uuid("ID do técnico inválido").optional(),
  categoryId: z.uuid("ID da categoria inválido").optional(),
});

export type UpdateTicketDTO = z.infer<typeof updateTicketSchema>;
