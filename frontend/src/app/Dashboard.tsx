import { useEffect, useMemo } from "react";
import { useTaskContext } from "@/context/taskContext";
import { useNavigate } from "react-router-dom";

const statusClass: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  in_progress: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { fetchTasks, tasks, totalTasksCount, loading } = useTaskContext();

  useEffect(() => {
    if (tasks.length === 0) {
      fetchTasks();
    }
  }, [fetchTasks, tasks.length]);

  const inProgress = useMemo(() => {
    return tasks.filter((t) => t.status === "in_progress").length;
  }, [tasks]);

  const completed = useMemo(() => {
    return tasks.filter((t) => t.status === "completed").length;
  }, [tasks]);

  const progress = totalTasksCount
    ? Math.round((completed / totalTasksCount) * 100)
    : 0;

  return (
    <div className="min-h-screen p-6 transition-colors max-w-7xl mx-auto text-gray-900">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <div className="flex gap-3">
          <button
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
            onClick={() => navigate("/tasks/new")}
          >
            Add Task
          </button>
          <button
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
            onClick={() => navigate("/tasks")}
          >
            View All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium text-gray-600">Total Tasks</h2>
          <div className="mt-3">
            <p className="text-2xl font-bold">{totalTasksCount}</p>
          </div>
        </div>

        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium text-gray-600">In Progress</h2>
          <div className="mt-3">
            <p className="text-2xl font-bold text-blue-500">{inProgress}</p>
          </div>
        </div>

        <div className="rounded-lg border bg-white p-5 shadow-sm">
          <h2 className="text-sm font-medium text-gray-600">Completed</h2>
          <div className="mt-3">
            <p className="text-2xl font-bold text-green-500">{completed}</p>
          </div>
        </div>
      </div>

      <div className="mb-6 rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium text-gray-600">
          Progress Overview
        </h2>
        <div className="h-3 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full bg-green-500 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
          <p className="text-sm mt-2">{progress}% completed</p>
      </div>

      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-sm font-medium text-gray-600">Recent Tasks</h2>
        <div className="space-y-3">
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
            </div>
          ) : (
            <>
              {tasks.slice(0, 5).map((task, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b pb-2 last:border-none"
                >
                  <span>{task.title}</span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      statusClass[task.status]
                    }`}
                  >
                    {task.status.replace("_", " ")}
                  </span>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
