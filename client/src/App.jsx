
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Could not load tasks.");
        const data = await response.json();
        setTasks(data);
      } catch {
        setError("Backend connection failed. Make sure your server is running on port 5000.");
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === "Completed").length;
  const pendingTasks = tasks.filter(task => task.status === "Pending").length;
  const progress = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const highPriority = tasks.filter(task => task.priority === "High" && task.status !== "Completed").length;

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === "All" || task.status === filter;
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "").toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  function resetForm() {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setEditingTaskId(null);
    setShowForm(false);
  }

  function openNewTask() {
    setEditingTaskId(null);
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setShowForm(true);
  }

  function editTask(task) {
    setEditingTaskId(task.id);
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    const existingTask = tasks.find(task => task.id === editingTaskId);
    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      status: existingTask?.status || "Pending"
    };

    setSaving(true);
    setError("");

    try {
      const response = await fetch(
        editingTaskId !== null ? `${API_URL}/${editingTaskId}` : API_URL,
        {
          method: editingTaskId !== null ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData)
        }
      );

      if (!response.ok) throw new Error("Task could not be saved.");

      if (editingTaskId !== null) {
        setTasks(previous =>
          previous.map(task =>
            task.id === editingTaskId ? { ...task, ...taskData } : task
          )
        );
      } else {
        const newTask = await response.json();
        setTasks(previous => [newTask, ...previous]);
      }

      resetForm();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Task could not be deleted.");

      setTasks(previous => previous.filter(task => task.id !== id));

      if (editingTaskId === id) resetForm();
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleStatus(task) {
    const updatedTask = {
      ...task,
      status: task.status === "Pending" ? "Completed" : "Pending"
    };

    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask)
      });

      if (!response.ok) throw new Error("Status could not be updated.");

      setTasks(previous =>
        previous.map(item => item.id === task.id ? updatedTask : item)
      );
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h2>taskflow<span>.</span></h2>
            <small>PERSONAL WORKSPACE</small>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav">
          <a className="nav-link active" href="#overview">
            <span>▦</span> Overview
          </a>
          <a className="nav-link" href="#my-tasks">
            <span>☷</span> My Tasks
            <span className="nav-count">{totalTasks}</span>
          </a>
          <a className="nav-link" href="#progress">
            <span>◷</span> Progress
          </a>
        </nav>

        <div className="sidebar-tip">
          <div className="tip-icon">✧</div>
          <h3>Small steps, big results.</h3>
          <p>Stay focused and make today count. You've got this!</p>
        </div>

        <div className="sidebar-footer">
          <div className="avatar">C</div>
          <div>
            <strong>Charanya</strong>
            <small>Workspace owner</small>
          </div>
          <span className="online-dot"></span>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="topbar-right">
            <span className="today-date">◷ &nbsp;{today}</span>
            <div className="top-avatar">C</div>
          </div>
        </header>

        <div className="page-content" id="overview">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">YOUR PRODUCTIVITY SPACE</p>
              <h1>Good day, Charanya <span className="wave">✦</span></h1>
              <p className="welcome-subtitle">A little progress each day adds up to big results.</p>
            </div>
            <button className="primary-button" onClick={openNewTask}>
              <span>＋</span> Create new task
            </button>
          </section>

          {error && (
            <div className="error-message">
              <span>⚠</span> {error}
              <button onClick={() => setError("")}>×</button>
            </div>
          )}

          <section className="stats-grid">
            <div className="stat-card stat-purple">
              <div className="stat-top">
                <span className="stat-icon">▤</span>
                <span className="stat-caption">ALL TASKS</span>
              </div>
              <div className="stat-number">{totalTasks}</div>
              <p>Total tasks in your workspace</p>
              <div className="stat-decoration">▤</div>
            </div>

            <div className="stat-card stat-orange">
              <div className="stat-top">
                <span className="stat-icon">◷</span>
                <span className="stat-caption">IN PROGRESS</span>
              </div>
              <div className="stat-number">{pendingTasks}</div>
              <p>Tasks waiting to be completed</p>
              <div className="stat-decoration">◷</div>
            </div>

            <div className="stat-card stat-green">
              <div className="stat-top">
                <span className="stat-icon">✓</span>
                <span className="stat-caption">COMPLETED</span>
              </div>
              <div className="stat-number">{completedTasks}</div>
              <p>Tasks successfully finished</p>
              <div className="stat-decoration">✓</div>
            </div>
          </section>

          <section className="middle-grid" id="progress">
            <div className="progress-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">YOUR ACTIVITY</p>
                  <h2>Completion overview</h2>
                </div>
                <span className="mini-tag">THIS WORKSPACE</span>
              </div>

              <div className="progress-content">
                <div
                  className="progress-ring"
                  style={{ "--progress": `${progress}%` }}
                >
                  <div className="ring-inner">
                    <strong>{progress}%</strong>
                    <span>completed</span>
                  </div>
                </div>
                <div className="progress-details">
                  <div className="progress-legend">
                    <span className="legend-dot purple-dot"></span>
                    <div><strong>{completedTasks} Completed</strong><small>Great work!</small></div>
                  </div>
                  <div className="progress-legend">
                    <span className="legend-dot orange-dot"></span>
                    <div><strong>{pendingTasks} Pending</strong><small>Keep going!</small></div>
                  </div>
                  <div className="progress-legend">
                    <span className="legend-dot grey-dot"></span>
                    <div><strong>{totalTasks} Total</strong><small>Your task count</small></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="focus-panel">
              <div className="focus-icon">✧</div>
              <p className="eyebrow">FOCUS CHECK</p>
              <h2>Make today<br />meaningful.</h2>
              <p>You have <strong>{pendingTasks} task{pendingTasks === 1 ? "" : "s"}</strong> left to complete. One step at a time!</p>
              <div className="focus-bottom">
                <span>High priority tasks</span>
                <strong>{highPriority}</strong>
              </div>
            </div>
          </section>

          {showForm && (
            <section className="form-panel" id="task-form">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">{editingTaskId !== null ? "UPDATE YOUR WORK" : "PLAN SOMETHING GREAT"}</p>
                  <h2>{editingTaskId !== null ? "Edit task" : "Create a new task"}</h2>
                </div>
                <button className="close-form" onClick={resetForm}>×</button>
              </div>

              <form onSubmit={handleSubmit} className="task-form">
                <div className="form-field">
                  <label>Task title</label>
                  <input
                    type="text"
                    placeholder="e.g. Complete React assignment"
                    value={title}
                    onChange={event => setTitle(event.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Description</label>
                  <textarea
                    placeholder="Add a few details about this task..."
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                    rows="3"
                  />
                </div>

                <div className="form-field">
                  <label>Priority level</label>
                  <select value={priority} onChange={event => setPriority(event.target.value)}>
                    <option value="Low">Low priority</option>
                    <option value="Medium">Medium priority</option>
                    <option value="High">High priority</option>
                  </select>
                </div>

                <div className="form-actions">
                  <button type="button" className="secondary-button" onClick={resetForm}>Cancel</button>
                  <button type="submit" className="primary-button" disabled={saving}>
                    {saving ? "Saving..." : editingTaskId !== null ? "Save changes" : "＋ Add task"}
                  </button>
                </div>
              </form>
            </section>
          )}

          <section className="tasks-section" id="my-tasks">
            <div className="tasks-heading">
              <div>
                <p className="eyebrow">STAY ON TOP OF THINGS</p>
                <h2>Your tasks <span className="task-total">{totalTasks}</span></h2>
              </div>
              <button className="outline-button" onClick={openNewTask}>＋ New task</button>
            </div>

            <div className="task-toolbar">
              <div className="search-box">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search your tasks..."
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />
              </div>

              <div className="filter-tabs">
                {["All", "Pending", "Completed"].map(item => (
                  <button
                    key={item}
                    className={filter === item ? "filter-active" : ""}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                    {item === "All" && <span>{totalTasks}</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="task-list">
              {loading ? (
                <div className="empty-state">
                  <div className="empty-icon">◌</div>
                  <h3>Loading your workspace...</h3>
                  <p>Getting your tasks ready.</p>
                </div>
              ) : filteredTasks.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">✧</div>
                  <h3>{search ? "No matching tasks" : "Your space is clear!"}</h3>
                  <p>{search ? "Try another search term." : "Create your first task and get things moving."}</p>
                  {!search && <button className="primary-button" onClick={openNewTask}>＋ Create your first task</button>}
                </div>
              ) : (
                filteredTasks.map(task => (
                  <article className={`task-card ${task.status === "Completed" ? "task-done" : ""}`} key={task.id}>
                    <button
                      className={`task-check ${task.status === "Completed" ? "checked" : ""}`}
                      onClick={() => toggleStatus(task)}
                      title="Change task status"
                    >
                      {task.status === "Completed" ? "✓" : ""}
                    </button>

                    <div className="task-main">
                      <h3>{task.title}</h3>
                      <p>{task.description || "No description added."}</p>
                      <div className="task-meta">
                        <span className={`status-pill ${task.status.toLowerCase()}`}>
                          <span></span>{task.status}
                        </span>
                        <span className={`priority-pill ${task.priority.toLowerCase()}`}>
                          {task.priority} priority
                        </span>
                      </div>
                    </div>

                    <div className="task-card-actions">
                      <button className="icon-button edit-action" onClick={() => editTask(task)} title="Edit task">✎</button>
                      <button className="icon-button delete-action" onClick={() => deleteTask(task.id)} title="Delete task">⌫</button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          <footer className="page-footer">
            <span>✦ TaskFlow Workspace</span>
            <span>Built to help you do your best work.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
