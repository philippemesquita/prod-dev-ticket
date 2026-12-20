import type { FastifyRequest, FastifyReply } from "fastify";
import {
  createUserService,
  profileService,
  listAllUsersService,
  updateUserService,
  deleteUserService,
} from "@/services/user-service";
import { createUserSchema, updateUserSchema } from "@/schemas/user-schema";
import { idParamsSchema } from "@/schemas/global-schema";

export async function createUserController(request: FastifyRequest, reply: FastifyReply) {
  const { name, email, password, role } = createUserSchema.parse(request.body);

  const user = await createUserService({ name, email, password, role });

  return reply.status(201).send({
    message: "Usuário criado com sucesso",
    user,
  });
}

export async function listAllUsersController(request: FastifyRequest, reply: FastifyReply) {
  const users = await listAllUsersService();

  return reply.status(200).send(users);
}

export async function updateUserController(request: FastifyRequest, reply: FastifyReply) {
  const { name, email, password, role } = updateUserSchema.parse(request.body);
  const { id } = idParamsSchema.parse(request.params);

  const user = await updateUserService(id, { name, email, password, role });

  reply.status(200).send({
    message: "Dados atualizado",
    user,
  });
}

export async function deleteUserController(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamsSchema.parse(request.params);

  await deleteUserService(id);

  return reply.status(200).send({
    message: "Usuário apagado",
  });
}

export async function profileController(request: FastifyRequest, reply: FastifyReply) {
  const userId = request.user.id;

  const user = await profileService(userId);

  return reply.status(200).send(user);
}
