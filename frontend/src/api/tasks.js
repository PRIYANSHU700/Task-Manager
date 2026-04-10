const BASE = "/tasks";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (res.status === 204) return null;

  const body = await res.json();

  if (!res.ok) {
    throw new Error(body.error || "Something went wrong");
  }

  return body.data;
}

export const api = {
  getTasks: (filter) => {
    const qs = filter && filter !== "all" ? `?filter=${filter}` : "";
    return request(`/${qs}`);
  },
  createTask: (title) =>
    request("/", { method: "POST", body: JSON.stringify({ title }) }),
  updateTask: (id, fields) =>
    request(`/${id}`, { method: "PATCH", body: JSON.stringify(fields) }),
  deleteTask: (id) =>
    request(`/${id}`, { method: "DELETE" }),
};
