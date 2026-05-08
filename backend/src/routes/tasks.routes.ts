import { taskService } from "../services/task.service";
import { createTaskSchema, updateTaskSchema } from "../validators/task.validator";

export async function tasksRoutes(app: any) {

  // GET ALL
  app.get("/tasks", async () => {
    return await taskService.getAll();
  });

  // GET BY ID
  app.get("/tasks/:id", async (req: any, reply: any) => {
    const id = Number(req.params.id);

    const task = await taskService.getById(id);

    if (!task) {
      return reply.status(404).send({ message: "Task not found" });
    }

    return task;
  });

  // CREATE
  app.post("/tasks", async (req: any, reply: any) => {
    try {
      const data = createTaskSchema.parse(req.body);

      const task = await taskService.create(data);

      return reply.code(201).send(task);

    } catch (err: any) {
      return reply.status(400).send(err.errors);
    }
  });

  // UPDATE
  app.put("/tasks/:id", async (req: any, reply: any) => {
    const id = Number(req.params.id);

    try {
      const data = updateTaskSchema.parse(req.body);

      const task = await taskService.update(id, data);

      if (!task) {
        return reply.status(404).send({ message: "Task not found" });
      }

      return task;

    } catch (err: any) {
      return reply.status(400).send(err.errors);
    }
  });

  // DELETE
  app.delete("/tasks/:id", async (req: any, reply: any) => {
    const id = Number(req.params.id);

    const task = await taskService.delete(id);

    if (!task) {
      return reply.status(404).send({ message: "Task not found" });
    }

    return { message: "Task deleted successfully" };
  });
}