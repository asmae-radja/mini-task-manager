import type { Task } from "../types/task";

const API_URL = "http://localhost:3000/tasks";

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(API_URL);
  return response.json();
}

export async function createTask(data: {
  title: string;
  description?: string;
}) {
  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });

  return response.json();
}

export async function updateTask(id: number, data: any) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
}

export async function deleteTask(id: number) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}