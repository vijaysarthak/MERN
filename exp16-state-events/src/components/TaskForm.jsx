import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onAddTask({ title: cleanTitle, priority });
    setTitle("");
    setPriority("Medium");
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Enter a task"
        aria-label="Task title"
      />
      <select value={priority}
        onChange={(event) => setPriority(event.target.value)}>
        <option>Low</option><option>Medium</option><option>High</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
}
