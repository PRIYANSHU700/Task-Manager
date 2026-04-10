const express = require("express");
const store = require("../store");

const router = express.Router();

// GET /tasks — return all tasks
router.get("/", (req, res) => {
  const { filter } = req.query;
  let tasks = store.getAll();

  if (filter === "completed") tasks = tasks.filter((t) => t.completed);
  else if (filter === "incomplete") tasks = tasks.filter((t) => !t.completed);

  res.json({ data: tasks });
});

// POST /tasks — create a new task
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return res.status(400).json({ error: "title is required and must be a non-empty string" });
  }

  if (title.trim().length > 200) {
    return res.status(400).json({ error: "title must be 200 characters or fewer" });
  }

  const task = store.create(title);
  res.status(201).json({ data: task });
});

// PATCH /tasks/:id — update a task (completed status or title)
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;

  const existing = store.getById(id);
  if (!existing) {
    return res.status(404).json({ error: "Task not found" });
  }

  const fields = {};

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "completed must be a boolean" });
    }
    fields.completed = completed;
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({ error: "title must be a non-empty string" });
    }
    if (title.trim().length > 200) {
      return res.status(400).json({ error: "title must be 200 characters or fewer" });
    }
    fields.title = title.trim();
  }

  if (Object.keys(fields).length === 0) {
    return res.status(400).json({ error: "At least one of completed or title must be provided" });
  }

  const updated = store.update(id, fields);
  res.json({ data: updated });
});

// DELETE /tasks/:id — delete a task
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const deleted = store.remove(id);

  if (!deleted) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.status(204).send();
});

module.exports = router;
