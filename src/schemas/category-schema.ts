import { z } from "zod";

export const categorySchema = z.object({
  name: z
    .string("Nome da categoria é obrigatório")
    .min(3, "Nome da categoria deve ter no mínimo 3 caracteres"),
});
