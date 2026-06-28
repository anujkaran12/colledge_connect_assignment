import { useEffect, useState } from "react";
import { useTaskContext } from "@/context/taskContext";
import { useNavigate } from "react-router-dom";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  in_progress: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
};

const priorityColors: Record<string, string> = {
  low: "bg-green-100 text-green-800",
  medium: "bg-orange-100 text-orange-800",
  high: "bg-red-100 text-red-800",
};

const AllTasks = () => {
  const navigate = useNavigate();
  const {
    tasks,
    fetchTasks,
    loading,
    filteredTasksCount,
    totalPages,
    currentPage,
  } = useTaskContext();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [sort, setSort] = useState<"new" | "old">("new");

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchTasks({ search, status, priority, sort, page, limit: 10 });
    }, 250);

    return () => clearTimeout(timer);
  }, [fetchTasks, page, priority, search, sort, status]);

  useEffect(() => {
    setPage(1);
  }, [search, status, priority, sort]);

  return (
    <main className="mx-auto max-w-7xl p-6 text-gray-900">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">All Tasks</h1>
          <p className="mt-1 text-sm text-gray-500">
            {filteredTasksCount} task{filteredTasksCount === 1 ? "" : "s"} found
          </p>
        </div>
        <button
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
          onClick={() => navigate("/tasks/new")}
        >
          Add Task
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-medium text-gray-700">
          Search
          <input
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
            placeholder="Search by title"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label className="text-sm font-medium text-gray-700">
          Status
          <select
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>

        <label className="text-sm font-medium text-gray-700">
          Priority
          <select
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
          >
            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>

        <label className="text-sm font-medium text-gray-700">
          Date Order
          <select
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
            value={sort}
            onChange={(event) => setSort(event.target.value as "new" | "old")}
          >
            <option value="new">Newest First</option>
            <option value="old">Oldest First</option>
          </select>
        </label>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
        </div>
      ) : tasks.length === 0 ? (
        <div className="rounded-lg border bg-white py-16 text-center text-gray-600">
          No tasks found.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-white shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">#</th>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Description</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task, index) => (
                <tr
                  key={task._id}
                  className="cursor-pointer border-t hover:bg-gray-50"
                  onClick={() => navigate(`/tasks/edit/${task._id}`)}
                >
                  <td className="px-4 py-3">
                    {(currentPage - 1) * 10 + index + 1}
                  </td>
                  <td className="px-4 py-3 font-medium">{task.title}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {task.description}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusColors[task.status]
                      }`}
                    >
                      {task.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        priorityColors[task.priority]
                      }`}
                    >
                      {task.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {task.due_date
                      ? new Date(task.due_date).toISOString().split("T")[0]
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filteredTasksCount > 0 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => setPage((value) => Math.max(value - 1, 1))}
            disabled={page === 1 || loading}
          >
            Prev
          </button>
          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => setPage((value) => Math.min(value + 1, totalPages))}
            disabled={page === totalPages || loading}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
};

export default AllTasks;
