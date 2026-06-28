import { config } from "dotenv";
config();
import express, { Request, Response } from "express";
import { taskRouter } from "./routes/task.router";
import cors from "cors";
import "./db";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  })
);
app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TypeScript + Express!");
});

app.use("/api/tasks", taskRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
