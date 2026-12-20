import type { FastifyRequest, FastifyReply } from "fastify";
import { loginService } from "@/services/auth-service";
import { loginSchema } from "@/schemas/auth-schema";

export async function logiController(request: FastifyRequest, reply: FastifyReply) {
  const { email, password } = loginSchema.parse(request.body);

  const user = await loginService({ email, password });

  const token = await reply.jwtSign({ id: user.id, role: user.role }, { sign: { expiresIn: "1h" } });

  return reply
    .setCookie("session", token, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60,
    })
    .status(200)
    .send(user);
}
