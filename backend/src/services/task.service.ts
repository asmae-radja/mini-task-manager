import { db } from "../db";
import { tasks } from "../schema/tasks";
import { eq } from "drizzle-orm";

export const taskService = {

  // GET ALL
  getAll: async () => {
    return await db.select().from(tasks);
  },

  // GET BY ID
  getById: async (id: number) => {
    const result = await db.select().from(tasks).where(eq(tasks.id, id));
    return result[0];
  },

  // CREATE
  create: async (data: { title: string; description?: string }) => {
    const result = await db.insert(tasks).values(data).returning();
    return result[0];
  },

  // UPDATE
  update: async (id: number, data: any) => {
    const result = await db
      .update(tasks)
      .set(data)
      .where(eq(tasks.id, id))
      .returning();

    return result[0];
  },

  // DELETE
  delete: async (id: number) => {
    const result = await db
      .delete(tasks)
      .where(eq(tasks.id, id))
      .returning();

    return result[0];
  },
};