const { v4: uuidv4 } = require("uuid");

// In-memory store — seeded with a couple of example tasks
let tasks = [
  {
    id: uuidv4(),
    title: "Review pull requests",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: "Write unit tests for auth module",
    completed: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const getAll = () => [...tasks];

const getById = (id) => tasks.find((t) => t.id === id) || null;

const create = (title) => {
  const task = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  return task;
};

const update = (id, fields) => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  tasks[index] = { ...tasks[index], ...fields };
  return tasks[index];
};

const remove = (id) => {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
