import { prisma } from "@/lib/prisma";
import { hash } from "bcrypt";

import { AppError } from "@/utils/AppError";
import type { CreateUserDTO, UpdateUserDTO } from "@/schemas/user-schema";

export async function createUserService(data: CreateUserDTO) {
  const userExists = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (userExists) {
    throw new AppError("E-mail informado já está em uso", 409);
  }

  const hashedPassword = await hash(data.password, 10);

  return await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
}

export async function listAllUsersService() {
  return await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });
}

export async function updateUserService(userId: string, data: UpdateUserDTO) {
  const updateData = {
    ...(data.name !== undefined && { name: data.name }),
    ...(data.email !== undefined && { email: data.email }),
    ...(data.password !== undefined && { password: await hash(data.password, 10) }),
    ...(data.role !== undefined && { role: data.role }),
  };

  const userExists = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!userExists) {
    throw new AppError("Usuário não encontrado", 404);
  }

  const user = await prisma.user.update({
    where: {
      id: userId,
    },
    data: updateData,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  return user;
}

export async function deleteUserService(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new AppError("Usuário não encontrado", 404);
  }

  return await prisma.user.delete({
    where: { id: userId },
  });
}

export async function profileService(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  return user;
}
