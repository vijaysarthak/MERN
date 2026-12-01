export default function TaskSummary({ tasks }) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  return (
    <section className="summary">
      <span>Total: {tasks.length}</span>
      <span>Pending: {pending}</span>
      <span>Completed: {completed}</span>
    </section>
  );
}
