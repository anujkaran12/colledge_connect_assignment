import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useTaskContext } from "@/context/taskContext";
import { Task } from "@/types/types";

const EditTask = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { fetchTasks } = useTaskContext();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "pending",
    priority: "medium",
    due_date: "",
  });

  const fetchTask = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/tasks/${id}`
      );
      const fetchedTask: Task = res.data.task;

      setTask(fetchedTask);
      setFormData({
        title: fetchedTask.title,
        description: fetchedTask.description,
        status: fetchedTask.status,
        priority: fetchedTask.priority,
        due_date: fetchedTask.due_date
          ? new Date(fetchedTask.due_date).toISOString().split("T")[0]
          : "",
      });
    } catch {
      toast.error("Task not found.");
      navigate("/tasks");
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchTask();
  }, [fetchTask]);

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
    if (!task) return;

    if (!formData.title.trim() || !formData.description.trim()) {
      toast.warning("Please fill in title and description.");
      return;
    }

    setSaving(true);
    try {
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/tasks/${task._id}`,
        {
          ...formData,
          title: formData.title.trim(),
          description: formData.description.trim(),
          due_date: formData.due_date || undefined,
        }
      );
      toast.success("Task updated successfully.");
      await fetchTasks();
      navigate("/tasks");
    } catch {
      toast.error("Failed to update task. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!task) return;

    const shouldDelete = confirm("Delete this task?");
    if (!shouldDelete) return;

    setDeleting(true);
    try {
      await axios.delete(
        `${import.meta.env.VITE_BACKEND_URL}/api/tasks/${task._id}`
      );
      toast.success("Task deleted successfully.");
      await fetchTasks();
      navigate("/tasks");
    } catch {
      toast.error("Failed to delete task. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
      </div>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg rounded-lg border bg-white p-6 shadow-sm"
      >
        <h1 className="text-2xl font-semibold text-gray-900">Edit Task</h1>
        <p className="mt-1 text-sm text-gray-500">
          Update the task details below.
        </p>

        <div className="mt-6 space-y-5">
          <label className="block text-sm font-medium text-gray-700">
            Title
            <input
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-900"
              name="title"
              value={formData.title}
              onChange={updateField}
              disabled={saving || deleting}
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
              disabled={saving || deleting}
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
                disabled={saving || deleting}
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
                disabled={saving || deleting}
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
              disabled={saving || deleting}
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
            onClick={handleDelete}
            disabled={saving || deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
          <button
            type="button"
            className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-100"
            onClick={() => navigate("/tasks")}
            disabled={saving || deleting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
            disabled={saving || deleting}
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </main>
  );
};

export default EditTask;
