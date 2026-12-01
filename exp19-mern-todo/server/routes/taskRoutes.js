const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth); // Every route below requires a valid JWT.

// READ: list only the logged-in user's tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) { res.status(500).json({ message: "Could not fetch tasks" }); }
});

// CREATE
router.post("/", async (req, res) => {
  try {
    const title = req.body.title?.trim();
    if (!title) return res.status(400).json({ message: "Task title is required" });
    const task = await Task.create({
      user: req.userId, title,
      description: req.body.description || "",
      dueDate: req.body.dueDate || null
    });
    res.status(201).json(task);
  } catch (error) { res.status(400).json({ message: "Could not create task" }); }
});

// UPDATE: filter by both task ID and authenticated user ID
router.put("/:id", async (req, res) => {
  try {
    const updates = {};
    if (typeof req.body.title === "string") updates.title = req.body.title.trim();
    if (typeof req.body.description === "string") updates.description = req.body.description;
    if (typeof req.body.completed === "boolean") updates.completed = req.body.completed;
    if (req.body.dueDate !== undefined) updates.dueDate = req.body.dueDate || null;
    if (updates.title === "") return res.status(400).json({ message: "Title cannot be empty" });

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { $set: updates }, { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (error) { res.status(400).json({ message: "Could not update task" }); }
});

// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (error) { res.status(400).json({ message: "Could not delete task" }); }
});

module.exports = router;
