import type { Task } from "../types/task";

type Props = {
  task: Task;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
};

function TaskItem({ task, onDelete, onEdit }: Props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", marginTop: "10px" }}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <p>Status: {task.completed ? "✔ Done" : "⏳ Pending"}</p>

      <button onClick={() => onDelete(task.id)} style={{ background: "red", color: "white" }}>
        Delete
      </button>

      <button onClick={() => onEdit(task)} style={{ marginLeft: "10px", background: "blue", color: "white" }}>
        Edit
      </button>
    </div>
  );
}

export default TaskItem;