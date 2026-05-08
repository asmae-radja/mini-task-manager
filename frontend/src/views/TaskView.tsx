import { useEffect, useState } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "../api/tasks";
import type { Task } from "../types/task";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import EditTaskForm from "../components/EditTaskForm";

function TaskView() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreate = async (title: string, description: string) => {
    await createTask({ title, description });
    loadTasks();
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    loadTasks();
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
  };

  const handleUpdate = async (data: {
    title: string;
    description: string;
  }) => {
    if (!editingTask) return;

    await updateTask(editingTask.id, data);

    setEditingTask(null);
    loadTasks();
  };

  return (
    <div style={{ padding: "40px", maxWidth: "600px", margin: "auto" }}>
      <h1>Mini Task Manager</h1>

      <TaskForm onCreate={handleCreate} />

      {editingTask && (
        <EditTaskForm task={editingTask} onUpdate={handleUpdate} onCancel={() => setEditingTask(null)} />
      )}

      <hr />

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      ))}
    </div>
  );
}

export default TaskView;