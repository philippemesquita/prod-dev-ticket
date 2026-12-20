import type { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import {
  createCategoryService,
  listCategoriesService,
  updateCategoryService,
  deleteCategoryService,
} from "@/services/category-service";
import { categorySchema } from "@/schemas/category-schema";
import { idParamsSchema } from "@/schemas/global-schema";

export async function createCategoryController(request: FastifyRequest, reply: FastifyReply) {
  const { name } = categorySchema.parse(request.body);
  const { id } = request.user;

  const category = await createCategoryService(id, name);

  return reply.status(201).send(category);
}

export async function listCategoriesController(request: FastifyRequest, reply: FastifyReply) {
  return await listCategoriesService();
}

export async function updateCategoryController(request: FastifyRequest, reply: FastifyReply) {
  const { name } = categorySchema.parse(request.body);
  const { id } = idParamsSchema.parse(request.params);

  const category = await updateCategoryService(id, name);

  return reply.status(200).send({
    message: "Categoria atualiza",
    category,
  });
}

export async function deleteCategoryController(request: FastifyRequest, reply: FastifyReply) {
  const { id } = idParamsSchema.parse(request.params);

  await deleteCategoryService(id);

  return reply.status(200).send({
    message: "Categoria deletada",
  });
}
