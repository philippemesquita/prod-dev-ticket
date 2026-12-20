import { prisma } from "@/lib/prisma";
import { AppError } from "@/utils/AppError";

export async function createCategoryService(userId: string, name: string) {
  const categoryExists = await prisma.category.findFirst({
    where: { name },
  });

  if (categoryExists) {
    throw new AppError("Categoria já existe", 409);
  }

  const category = await prisma.category.create({
    data: { name },
  });

  return category;
}

export async function listCategoriesService() {
  return await prisma.category.findMany();
}

export async function updateCategoryService(categoryId: string, name: string) {
  const categoryExists = await prisma.category.findUnique({
    where: { id: categoryId },
  });

  if (!categoryExists) {
    throw new AppError("Categoria não encontrada", 404);
  }

  const categoryNameExists = await prisma.category.findFirst({
    where: { name },
  });

  if (categoryNameExists) {
    throw new AppError("Categoria já existe", 409);
  }

  const category = await prisma.category.update({
    where: { id: categoryId },
    data: {
      name,
    },
  });

  return category;
}

export async function deleteCategoryService(categoryId: string) {
  const categoryExists = await prisma.category.findUnique({
    where: { id: categoryId },
  });

  if (!categoryExists) {
    throw new AppError("Categoria não encontrada", 404);
  }

  return await prisma.category.delete({
    where: { id: categoryId },
  });
}
