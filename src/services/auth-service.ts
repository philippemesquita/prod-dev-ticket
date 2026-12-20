import { prisma } from "@/lib/prisma";
import { AppError } from "@/utils/AppError";
import type { LoginDTO } from "@/schemas/auth-schema";
import { compare } from "bcrypt";

export async function loginService(data: LoginDTO) {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (!user) {
    throw new AppError("Usuário e/ou senha inválidos");
  }

  const passwordMatch = await compare(data.password, user.password);

  if (!passwordMatch) {
    throw new AppError("Usuário e/ou senha inválidos");
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
