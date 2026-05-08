import { useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "./api/tasks";
import type { Task } from "./types/task";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // LOAD TASKS
  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // CREATE TASK
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title) return;

    await createTask({
      title,
      description,
    });

    setTitle("");
    setDescription("");

    loadTasks();
  };

  // OPEN EDIT MODE
  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  // UPDATE TASK
  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!editingTask) return;

    await updateTask(editingTask.id, {
      title: editTitle,
      description: editDescription,
    });

    setEditingTask(null);
    setEditTitle("");
    setEditDescription("");

    loadTasks();
  };

  // DELETE TASK
  const handleDelete = async (id: number) => {
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <h1>Mini Task Manager</h1>

      {/* CREATE FORM */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        />

        <button type="submit">Create Task</button>
      </form>

      <hr />

      {/* EDIT FORM */}
      {editingTask && (
        <form onSubmit={handleUpdate} style={{ marginBottom: "20px" }}>
          <h3>Edit Task</h3>

          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <button type="submit">Update</button>

          <button
            type="button"
            onClick={() => setEditingTask(null)}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* TASK LIST */}
      {tasks.map((task) => (
        <div
          key={task.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginTop: "10px",
          }}
        >
          <h3>{task.title}</h3>
          <p>{task.description}</p>

          <p>
            Status: {task.completed ? "✔ Done" : "⏳ Pending"}
          </p>

          {/* DELETE */}
          <button
            onClick={() => handleDelete(task.id)}
            style={{
              background: "red",
              color: "white",
              padding: "5px 10px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Delete
          </button>

          {/* EDIT */}
          <button
            onClick={() => handleEdit(task)}
            style={{
              marginLeft: "10px",
              background: "blue",
              color: "white",
              padding: "5px 10px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;