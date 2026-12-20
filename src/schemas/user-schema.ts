import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string("Nome é obrigatório").min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string("E-mail é obrigatório").email("E-mail inválido"),
  password: z.string("Senha é obrigatório").min(3, "Senha deve ter no mínimo 3 caracteres"),
  role: z.enum(["USER", "TECHNICIAN", "ADMIN"]).default("USER"),
});

export type CreateUserDTO = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
  name: z.string("Nome é obrigatório").min(3, "Nome deve ter no mínimo 3 caracteres").optional(),
  email: z.string("E-mail é obrigatório").email("E-mail inválido").optional(),
  password: z.string("Senha é obrigatório").min(3, "Senha deve ter no mínimo 3 caracteres").optional(),
  role: z.enum(["USER", "TECHNICIAN", "ADMIN"]).optional(),
});

export type UpdateUserDTO = z.infer<typeof updateUserSchema>;

export const technicianIdSchema = z.object({
  technicianId: z.uuid("ID do técnico inválido"),
});
