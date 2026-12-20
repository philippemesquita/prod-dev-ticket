import type { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import { ZodError } from "zod";
import { AppError } from "@/utils/AppError";

export function errorHandler(error: FastifyError | AppError, request: FastifyRequest, reply: FastifyReply) {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      statusCode: error.statusCode,
      error: getErrorName(error.statusCode),
      message: error.message,
    });
  }

  // // Erro do Zod
  // if (error instanceof ZodError) {
  //   return reply.status(400).send({
  //     statusCode: 400,
  //     error: "Bad Request",
  //     message: error.issues[0]?.message,
  //   });
  // }

  //ou completo com todos erros caso tenha
  if (error instanceof ZodError) {
    return reply.status(400).send({
      statusCode: 400,
      error: "Bad Request",
      message: "Erro de validação.",
      issues: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  console.error(error);

  return reply.status(500).send({
    statusCode: 500,
    error: "Internal Server Error",
    message: "Erro interno do servidor.",
  });
}

function getErrorName(statusCode: number) {
  const errors: Record<number, string> = {
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    409: "Conflict",
    500: "Internal Server Error",
  };

  return errors[statusCode] || "Error";
}
