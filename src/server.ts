import { fastify } from "fastify";
import fastifyCookie from "@fastify/cookie";
import fastifyJwt from "@fastify/jwt";

import { errorHandler } from "@/middlewares/errorHandler-middleware";
import { mainRoutes } from "@/routes/main-routes";

const app = fastify({ logger: true });

app.register(fastifyCookie);

app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET!,
  cookie: {
    cookieName: "session",
    signed: false,
  },
});

app.get("/health", (req, res) => {
  return res.status(200).send({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.register(mainRoutes, { prefix: "/api/v1" });

app.setErrorHandler(errorHandler);

app.listen({ port: 3333, host: "0.0.0.0" }, (err) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }

  console.log("🚀 HTTP server running on http://localhost:3333");
});
