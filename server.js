require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api", (req, res) => {
  res.json({ message: "My Week 2 API!" });
});

app.get("/hello", (req, res) => {
  const { name, email } = req.query;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  res.json({ message: `Hello, ${name}!`, email });
});

app.get("/user/:id", (req, res) => {
  res.json({ message: `User ${req.params.id} profile` });
});

app.post("/api/users", (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  res.status(201).json({ message: "User created", user: { name, email } });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});

module.exports = app;
