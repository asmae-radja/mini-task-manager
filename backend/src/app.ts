import Fastify from "fastify";
import cors from "@fastify/cors";
import { tasksRoutes } from "./routes/tasks.routes";

export const app = Fastify({ logger: true });

app.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
});

app.register(tasksRoutes);

app.get("/", async () => {
  return { message: "API running" };
});