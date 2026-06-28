import { model, Schema } from "mongoose";
import { ITaskSchema } from "../types";

const taskSchema = new Schema<ITaskSchema>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "in_progress", "completed"],
      default: "pending",
      required: true,
    },

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
      required: true,
    },
    due_date: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export const taskModel = model<ITaskSchema>("task", taskSchema);
