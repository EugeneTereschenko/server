const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

/**
 * Middleware
 */
app.use(express.json({ limit: "1mb" }));

// Tiny request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${ms}ms)`);
  });
  next();
});

/**
 * Health check
 */
app.get("/healthz", (req, res) => {
  res.status(200).json({ ok: true, uptimeSeconds: Math.round(process.uptime()) });
});

/**
 * Home route
 */
app.get("/", (req, res) => {
  res.type("text").send(
    [
      "Node.js server is running.",
      "",
      "Try:",
      "  GET  /healthz",
      "  GET  /api/items",
      "  POST /api/items   { \"name\": \"Milk\" }",
      "  GET  /api/items/:id",
      "  PUT  /api/items/:id  { \"name\": \"Oat milk\" }",
      "  DELETE /api/items/:id",
      "  GET  /static/ (serves files from ./public)",
      "",
    ].join("\n")
  );
});

/**
 * Static files
 * Put files in ./public and access them at /static/<filename>
 */
app.use("/static", express.static(path.join(__dirname, "public")));

/**
 * Simple in-memory CRUD API
 */
let nextId = 1;
const items = new Map(); // id -> { id, name, createdAt }

app.get("/api/items", (req, res) => {
  res.json(Array.from(items.values()));
});

app.post("/api/items", (req, res) => {
  const name = (req.body?.name || "").trim();
  if (!name) return res.status(400).json({ error: "Field 'name' is required." });

  const item = { id: String(nextId++), name, createdAt: new Date().toISOString() };
  items.set(item.id, item);
  res.status(201).json(item);
});

app.get("/api/items/:id", (req, res) => {
  const item = items.get(req.params.id);
  if (!item) return res.status(404).json({ error: "Not found." });
  res.json(item);
});

app.put("/api/items/:id", (req, res) => {
  const existing = items.get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Not found." });

  const name = (req.body?.name || "").trim();
  if (!name) return res.status(400).json({ error: "Field 'name' is required." });

  const updated = { ...existing, name };
  items.set(existing.id, updated);
  res.json(updated);
});

app.delete("/api/items/:id", (req, res) => {
  const existed = items.delete(req.params.id);
  if (!existed) return res.status(404).json({ error: "Not found." });
  res.status(204).send();
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});