import { useState } from "react";

export function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const handleToggle = async () => {
    setBusy(true);
    try {
      await onToggle(task.id, !task.completed);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    try {
      await onDelete(task.id);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const trimmed = editValue.trim();
    if (!trimmed || trimmed === task.title) {
      setEditing(false);
      return;
    }
    setBusy(true);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleEditKeyDown = (e) => {
    if (e.key === "Escape") {
      setEditValue(task.title);
      setEditing(false);
    }
  };

  return (
    <li className={`task-item${task.completed ? " task-item--done" : ""}${busy ? " task-item--busy" : ""}`}>
      <input
        className="task-checkbox"
        type="checkbox"
        checked={task.completed}
        onChange={handleToggle}
        disabled={busy}
        aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
      />

      <div className="task-content">
        {editing ? (
          <form className="task-edit-form" onSubmit={handleEditSubmit}>
            <input
              className="task-edit-input"
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleEditKeyDown}
              maxLength={200}
              autoFocus
              disabled={busy}
              aria-label="Edit task title"
            />
            <button className="btn btn-sm btn-primary" type="submit" disabled={busy || !editValue.trim()}>
              Save
            </button>
            <button className="btn btn-sm btn-ghost" type="button" onClick={() => { setEditValue(task.title); setEditing(false); }}>
              Cancel
            </button>
          </form>
        ) : (
          <span
            className="task-title"
            onDoubleClick={() => !task.completed && setEditing(true)}
            title={task.completed ? "" : "Double-click to edit"}
          >
            {task.title}
          </span>
        )}
        <span className="task-date">{new Date(task.createdAt).toLocaleDateString()}</span>
      </div>

      <div className="task-actions">
        {!task.completed && !editing && (
          <button className="btn btn-sm btn-ghost" onClick={() => setEditing(true)} disabled={busy} aria-label="Edit task">
            Edit
          </button>
        )}
        <button className="btn btn-sm btn-danger" onClick={handleDelete} disabled={busy} aria-label="Delete task">
          Delete
        </button>
      </div>

      {error && <p className="task-error">{error}</p>}
    </li>
  );
}
