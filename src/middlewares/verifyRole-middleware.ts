import type { FastifyRequest, FastifyReply } from "fastify";
import { AppError } from "@/utils/AppError";

// export async function verifyRole(request: FastifyRequest, reply: FastifyReply) {
//   const userRole = request.user.role;

//   if (userRole !== "ADMIN") {
//     throw new AppError("Você não tem permissão", 403);
//   }
// }

export function verifyRole(roles: string[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const userRole = request.user.role;

    //Se a role do usuário logado for diferente passada na rota
    if (!roles.includes(userRole)) {
      throw new AppError("Você não tem permissão para acessar este recurso", 403);
    }
  };
}
