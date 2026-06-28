import React, {
  createContext,
  useCallback,
  useContext,
  useState,
  ReactNode,
} from "react";
import { Task } from "../types/types";
import axios from "axios";
import { toast } from "sonner";

export interface FetchTasksParams {
  search?: string;
  status?: string;
  priority?: string;
  sort?: "new" | "old";
  page?: number;
  limit?: number;
}

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  totalTasksCount: number;
  filteredTasksCount: number;
  totalPages: number;
  currentPage: number;
  fetchTasks: (params?: FetchTasksParams) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [totalTasksCount, setTotalTasksCount] = useState<number>(0);
  const [filteredTasksCount, setFilteredTasksCount] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const fetchTasks = useCallback(async (params: FetchTasksParams = {}) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/tasks`,
        { params }
      );
      setTasks(res.data.tasks);
      setTotalTasksCount(res.data.totalTasksCount);
      setFilteredTasksCount(res.data.filteredTasksCount);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.currentPage);
    } catch {
      toast.error("Unable to load tasks. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        fetchTasks,
        totalTasksCount,
        filteredTasksCount,
        totalPages,
        currentPage,
        loading,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};
