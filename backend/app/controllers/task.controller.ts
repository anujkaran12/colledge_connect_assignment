import { Request, Response } from "express";
import { taskModel } from "../models/task.model";
import { ICreateTask } from "../types";
import mongoose from "mongoose";

const allowedStatuses = ["pending", "in_progress", "completed"];
const allowedPriorities = ["low", "medium", "high"];

export const getAllTasks = async (req: Request, res: Response) => {
  try {
    const { search, status, priority, sort = "new", page, limit } = req.query;
    const filter: Record<string, unknown> = {};

    if (typeof search === "string" && search.trim()) {
      filter.title = { $regex: search.trim(), $options: "i" };
    }

    if (typeof status === "string" && status !== "all") {
      if (!allowedStatuses.includes(status)) {
        return res
          .status(400)
          .json({ msg: "Invalid status value", status: "error" });
      }
      filter.status = status;
    }

    if (typeof priority === "string" && priority !== "all") {
      if (!allowedPriorities.includes(priority)) {
        return res
          .status(400)
          .json({ msg: "Invalid priority value", status: "error" });
      }
      filter.priority = priority;
    }

    const pageNumber = Number(page) > 0 ? Number(page) : 1;
    const limitNumber = Number(limit) > 0 ? Number(limit) : 10;
    const skip = (pageNumber - 1) * limitNumber;
    const createdAtOrder = sort === "old" ? 1 : -1;

    const [tasks, totalTasksCount, filteredTasksCount] = await Promise.all([
      taskModel
        .find(filter)
        .sort({ createdAt: createdAtOrder })
        .skip(skip)
        .limit(limitNumber),
      taskModel.countDocuments(),
      taskModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      msg: "Tasks fetched successfully",
      tasks,
      totalTasksCount,
      filteredTasksCount,
      totalPages: Math.max(1, Math.ceil(filteredTasksCount / limitNumber)),
      currentPage: pageNumber,
      status: "success",
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Internal server error", status: "error" });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, status, priority, due_date }: ICreateTask =
      req.body;

    if (!title?.trim() || !description?.trim() || !status || !priority) {
      return res.status(400).json({
        msg: "Title, description, status and priority are required",
        status: "error",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res
        .status(400)
        .json({ msg: "Invalid status value", status: "error" });
    }

    if (!allowedPriorities.includes(priority)) {
      return res
        .status(400)
        .json({ msg: "Invalid priority value", status: "error" });
    }

    const newTask = await taskModel.create({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      due_date: due_date || undefined,
    });

    return res.status(201).json({
      msg: "Task created successfully",
      status: "success",
      task: newTask,
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Internal server error", status: "error" });
  }
};

export const getTaskById = async (req: Request, res: Response) => {
  try {
    const taskId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ msg: "Invalid task ID" });
    }
    const task = await taskModel.findById(taskId);
    if (task) {
      return res.status(200).json({
        msg: "Task found successfully",
        status: "success",
        task,
      });
    }
    return res.status(404).json({
      msg: "Task not found",
      status: "error",
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Internal server error", status: "error" });
  }
};

export const updateTaskById = async (req: Request, res: Response) => {
  try {
    const taskId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ msg: "Invalid task ID" });
    }
    const { title, description, priority, status, due_date } = req.body;

    if (title !== undefined && !title.trim()) {
      return res
        .status(400)
        .json({ msg: "Title cannot be empty", status: "error" });
    }

    if (description !== undefined && !description.trim()) {
      return res
        .status(400)
        .json({ msg: "Description cannot be empty", status: "error" });
    }

    if (status && !allowedStatuses.includes(status)) {
      return res
        .status(400)
        .json({ msg: "Invalid status value", status: "error" });
    }

    if (priority && !allowedPriorities.includes(priority)) {
      return res
        .status(400)
        .json({ msg: "Invalid priority value", status: "error" });
    }

    const task = await taskModel.findByIdAndUpdate(
      taskId,
      {
        title: title?.trim(),
        description: description?.trim(),
        priority,
        status,
        due_date: due_date || undefined,
      },
      { new: true, runValidators: true }
    );

    if (task) {
      return res.status(200).json({
        msg: "Task updated successfully",
        task,
        status: "success",
      });
    }
    return res.status(404).json({
      msg: "Task not found",
      status: "error",
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Internal server error", status: "error" });
  }
};

export const deleteTaskById = async (req: Request, res: Response) => {
  try {
    const taskId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({ msg: "Invalid task ID" });
    }
    const task = await taskModel.findByIdAndDelete(taskId);
    if (task) {
      return res
        .status(200)
        .json({ msg: "Task deleted successfully", status: "success" });
    }
    return res.status(404).json({
      msg: "Task not found",
      status: "error",
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Internal server error", status: "error" });
  }
};
