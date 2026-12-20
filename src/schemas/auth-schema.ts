import { z } from "zod";

export const loginSchema = z.object({
  email: z.string("E-mail é obrigatório").email("E-mail inválido."),
  password: z.string("Senha é obrigat´prio").min(3, "Senha de ter no mínimo 3 caracteres"),
});

export type LoginDTO = z.infer<typeof loginSchema>;
