export interface Task {
  _id?: string;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  priority: "low" | "medium" | "high";
  due_date?: Date;
  createdAt: string;
  updatedAt: string;
}
