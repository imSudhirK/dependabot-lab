
import Fastify from "fastify";

export function buildApp() {
  const app = Fastify();

  app.get("/health", async () => {
    return {
      status: "ok",
      service: "dependabot-lab",
    };
  });

  return app;
}
