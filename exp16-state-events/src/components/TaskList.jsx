export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) return <p>No tasks match this filter.</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id}>
          <label>
            <input type="checkbox" checked={task.completed}
              onChange={() => onToggle(task.id)} />
            <span className={task.completed ? "done" : ""}>
              {task.title} ({task.priority})
            </span>
          </label>
          <button onClick={() => onDelete(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
