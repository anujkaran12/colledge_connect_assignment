import { useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTaskContext } from "@/context/taskContext";

const AddTask = () => {
  const { fetchTasks } = useTaskContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    due_date: "",
  });

  const updateField = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      toast.warning("Please fill in title and description.");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/tasks`, {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        due_date: formData.due_date || undefined,
      });
      toast.success("Task added successfully.");
      await fetchTasks();
      navigate("/tasks");
    } catch {
      toast.error("Failed to add the task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-lg border bg-white p-6 shadow-sm"
      >
        <h1 className="mb-6 text-2xl font-semibold text-gray-900">
          Add New Task
        </h1>

        <div className="space-y-5">
          <label className="block text-sm font-medium text-gray-700">
            Title
            <input
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
              name="title"
              value={formData.title}
              onChange={updateField}
              disabled={loading}
              required
            />
          </label>

          <label className="block text-sm font-medium text-gray-700">
            Description
            <textarea
              className="mt-1 min-h-28 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
              name="description"
              value={formData.description}
              onChange={updateField}
              disabled={loading}
              required
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-gray-700">
              Status
              <select
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
                name="status"
                value={formData.status}
                onChange={updateField}
                disabled={loading}
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </label>

            <label className="block text-sm font-medium text-gray-700">
              Priority
              <select
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
                name="priority"
                value={formData.priority}
                onChange={updateField}
                disabled={loading}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>
          </div>

          <label className="block text-sm font-medium text-gray-700">
            Due Date
            <input
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
              name="due_date"
              type="date"
              value={formData.due_date}
              onChange={updateField}
              disabled={loading}
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
            onClick={() => navigate("/tasks")}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Task"}
          </button>
        </div>
      </form>
    </main>
  );
};

export default AddTask;
