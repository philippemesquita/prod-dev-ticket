import type { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "@/lib/prisma";
import { AppError } from "@/utils/AppError";

interface Payload {
  id: string;
  role: "USER" | "TECHNICIAN" | "ADMIN";
  iat: number;
  exp: number;
}

export async function authMiddleware(request: FastifyRequest, reply: FastifyReply) {
  try {
    const token = await request.jwtVerify<Payload>();
    const user = await prisma.user.findUnique({
      where: { id: token.id },
    });

    if (!user) {
      throw new AppError("Usuário não encontrado ou não existe", 404);
    }
  } catch (error) {
    throw new AppError("Acesso negado. Token inválido ou ausente", 401);
  }
}
