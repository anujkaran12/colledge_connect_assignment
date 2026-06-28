import { Types } from "mongoose";

export interface ITaskSchema {
  _id: Types.ObjectId;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  createdAt?: Date;
  updatedAt?: Date;
  due_date?: Date;
}

export interface ICreateTask {
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  due_date?: Date;
}
