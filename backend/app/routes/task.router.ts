import express from "express";
import {
  createTask,
  deleteTaskById,
  getAllTasks,
  getTaskById,
  updateTaskById,
} from "../controllers/task.controller";

export const taskRouter = express.Router();

taskRouter.get("/", getAllTasks);

taskRouter.post("/", createTask);

taskRouter.get("/:id", getTaskById);

taskRouter.put("/:id", updateTaskById);

taskRouter.delete("/:id", deleteTaskById);
