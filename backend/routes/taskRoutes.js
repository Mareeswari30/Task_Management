import express from "express";
import Task from "../models/tasks.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const { status, priority } = req.query;
  let filter = {};
  if (status === "completed") filter.completed = true;
  if (status === "pending") filter.completed = false;
  if (priority) filter.priority = priority;

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

router.put("/:id", async (req, res) => {
  const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
