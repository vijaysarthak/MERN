import { useCallback, useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [mode, setMode] = useState("login");
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "" });
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const request = useCallback(async (path, options = {}) => {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Request failed");
    return data;
  }, [token]);

  useEffect(() => {
    if (!token) return;
    request("/tasks")
      .then(setTasks)
      .catch(err => { setError(err.message); if (err.message.includes("token")) logout(); });
  }, [token, request]);

  function logout() {
    localStorage.removeItem("token");
    setToken("");
    setTasks([]);
  }

  async function submitAuth(event) {
    event.preventDefault(); setError(""); setLoading(true);
    try {
      const path = mode === "login" ? "/auth/login" : "/auth/register";
      const data = await request(path, {
        method: "POST", body: JSON.stringify(credentials)
      });
      localStorage.setItem("token", data.token);
      setToken(data.token);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }

  async function addTask(event) {
    event.preventDefault(); setError("");
    try {
      const created = await request("/tasks", {
        method: "POST", body: JSON.stringify({ title })
      });
      setTasks(current => [created, ...current]); setTitle("");
    } catch (err) { setError(err.message); }
  }

  async function toggleTask(task) {
    try {
      const updated = await request(`/tasks/${task._id}`, {
        method: "PUT", body: JSON.stringify({ completed: !task.completed })
      });
      setTasks(current => current.map(t => t._id === updated._id ? updated : t));
    } catch (err) { setError(err.message); }
  }

  async function deleteTask(id) {
    try {
      await request(`/tasks/${id}`, { method: "DELETE" });
      setTasks(current => current.filter(t => t._id !== id));
    } catch (err) { setError(err.message); }
  }

  if (!token) return (
    <main className="auth-page">
      <form className="panel auth-panel" onSubmit={submitAuth}>
        <h1>{mode === "login" ? "Welcome back" : "Create account"}</h1>
        {mode === "register" && <input required placeholder="Name"
          value={credentials.name} onChange={e => setCredentials({ ...credentials, name: e.target.value })} />}
        <input required type="email" placeholder="Email"
          value={credentials.email} onChange={e => setCredentials({ ...credentials, email: e.target.value })} />
        <input required type="password" minLength="8" placeholder="Password (8+ characters)"
          value={credentials.password} onChange={e => setCredentials({ ...credentials, password: e.target.value })} />
        <button disabled={loading}>{loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}</button>
        <p>{mode === "login" ? "New user?" : "Already registered?"}
          <button type="button" className="link" onClick={() => setMode(mode === "login" ? "register" : "login")}>
            {mode === "login" ? "Create account" : "Login"}
          </button>
        </p>
        {error && <p role="alert" className="error">{error}</p>}
      </form>
    </main>
  );

  return (
    <main className="app-page">
      <section className="panel">
        <header className="app-header"><div><p className="eyebrow">PERSONAL WORKSPACE</p>
          <h1>My Tasks</h1></div><button className="secondary" onClick={logout}>Logout</button></header>
        <form className="task-form" onSubmit={addTask}>
          <input required value={title} onChange={e => setTitle(e.target.value)}
            placeholder="What needs to be done?" />
          <button>Add task</button>
        </form>
        {error && <p role="alert" className="error">{error}</p>}
        <ul className="tasks">
          {tasks.map(task => <li key={task._id}>
            <label><input type="checkbox" checked={task.completed} onChange={() => toggleTask(task)} />
              <span className={task.completed ? "completed" : ""}>{task.title}</span></label>
            <button className="delete" onClick={() => deleteTask(task._id)}>Delete</button>
          </li>)}
        </ul>
        {tasks.length === 0 && <p className="empty">No tasks yet. Add your first task.</p>}
      </section>
    </main>
  );
}
