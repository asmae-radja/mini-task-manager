import { useState } from "react";

type Props = {
  onCreate: (title: string, description: string) => void;
};

function TaskForm({ onCreate }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title) return;

    onCreate(title, description);

    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button type="submit">Create</button>
    </form>
  );
}

export default TaskForm;