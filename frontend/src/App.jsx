import { useState } from "react";
import { useTasks } from "./hooks/useTasks";
import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import { FilterBar } from "./components/FilterBar";
import "./App.css";

export default function App() {
  const [filter, setFilter] = useState("all");
  const { tasks, loading, error, addTask, toggleTask, editTask, removeTask } = useTasks(filter);

  const counts = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    incomplete: tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Task Manager</h1>
        <p className="app-subtitle">Stay on top of what matters</p>
      </header>

      <main className="app-main">
        <TaskForm onAdd={addTask} />

        <FilterBar current={filter} onChange={setFilter} counts={counts} />

        {loading && <p className="status-msg">Loading tasks…</p>}

        {error && (
          <div className="error-banner" role="alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!loading && !error && tasks.length === 0 && (
          <p className="status-msg empty-msg">
            {filter === "all" ? "No tasks yet. Add one above!" : `No ${filter} tasks.`}
          </p>
        )}

        {!loading && tasks.length > 0 && (
          <ul className="task-list" aria-label="Task list">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={editTask}
                onDelete={removeTask}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
