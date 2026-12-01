import { useMemo, useReducer, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskSummary from "./components/TaskSummary";
import "./App.css";

const initialTasks = [
  { id: 1, title: "Complete React assignment", priority: "High", completed: false },
  { id: 2, title: "Revise component communication", priority: "Medium", completed: true }
];

function taskReducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { ...action.task, id: Date.now(), completed: false }];
    case "toggle":
      return state.map(t => t.id === action.id ? { ...t, completed: !t.completed } : t);
    case "delete":
      return state.filter(t => t.id !== action.id);
    default:
      return state;
  }
}

export default function App() {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);
  const [filter, setFilter] = useState("All");

  const visibleTasks = useMemo(() => tasks.filter(task =>
    filter === "All" || (filter === "Completed" ? task.completed : !task.completed)
  ), [tasks, filter]);

  return (
    <main className="container">
      <h1>Task Manager</h1>
      <TaskForm onAddTask={task => dispatch({ type: "add", task })} />
      <TaskSummary tasks={tasks} />
      <nav aria-label="Task filters">
        {["All", "Pending", "Completed"].map(item =>
          <button key={item} onClick={() => setFilter(item)}
            aria-pressed={filter === item}>{item}</button>
        )}
      </nav>
      <TaskList tasks={visibleTasks}
        onToggle={id => dispatch({ type: "toggle", id })}
        onDelete={id => dispatch({ type: "delete", id })} />
    </main>
  );
}
