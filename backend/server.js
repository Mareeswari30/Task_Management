import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cron from "node-cron";
import nodemailer from "nodemailer";
import Task from "./models/tasks.js"; 

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Routes
import taskRoutes from "./routes/taskRoutes.js";
app.use("/api/tasks", taskRoutes);
cron.schedule("0 * * * *", async () => { // every hour
  const tasks = await Task.find({ completed: false });
  tasks.forEach(async t => {
    const diff = (new Date(t.dueDate) - new Date()) / (1000 * 60 * 60);
    if (diff < 24 && !t.reminderSent) {
      // send email (if user model added)
      t.reminderSent = true;
      await t.save();
      console.log(`Reminder: ${t.title} is due soon!`);
    }
  });
});
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
