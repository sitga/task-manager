"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, CheckSquare } from "lucide-react";
import { Task, TaskFilters, CreateTaskInput, TaskStats, Status } from "@/app/types";
import TaskList from "@/app/components/TaskList";
import TaskForm from "@/app/components/TaskForm";
import TaskFiltersComponent from "@/app/components/TaskFilters";
import StatsPanel from "@/app/components/StatsPanel";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<TaskStats>({
    total: 0,
    completed: 0,
    completionRate: 0,
    byPriority: { HIGH: 0, MEDIUM: 0, LOW: 0 },
    todayTasks: 0,
  });
  const [filters, setFilters] = useState<TaskFilters>({
    status: "ALL",
    priority: "ALL",
    sortBy: "createdAt",
    sortOrder: "desc",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.status && filters.status !== "ALL") {
        params.append("status", filters.status);
      }
      if (filters.priority && filters.priority !== "ALL") {
        params.append("priority", filters.priority);
      }
      if (filters.sortBy) {
        params.append("sortBy", filters.sortBy);
      }
      if (filters.sortOrder) {
        params.append("sortOrder", filters.sortOrder);
      }

      const response = await fetch(`/api/tasks?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  const fetchStats = useCallback(async () => {
    setIsStatsLoading(true);
    try {
      const response = await fetch("/api/stats");
      if (!response.ok) throw new Error("Failed to fetch stats");
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setIsStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleCreateTask = async (data: CreateTaskInput) => {
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to create task");
      await fetchTasks();
      await fetchStats();
    } catch (error) {
      console.error("Error creating task:", error);
      alert("创建任务失败，请重试");
    }
  };

  const handleUpdateTask = async (data: CreateTaskInput) => {
    if (!editingTask) return;
    try {
      const response = await fetch(`/api/tasks/${editingTask.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed to update task");
      await fetchTasks();
      await fetchStats();
      setEditingTask(null);
    } catch (error) {
      console.error("Error updating task:", error);
      alert("更新任务失败，请重试");
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm("确定要删除这个任务吗？")) return;
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete task");
      await fetchTasks();
      await fetchStats();
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("删除任务失败，请重试");
    }
  };

  const handleStatusChange = async (id: string, status: Status) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;

      const response = await fetch(`/api/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...task, status }),
      });
      if (!response.ok) throw new Error("Failed to update task");
      await fetchTasks();
      await fetchStats();
    } catch (error) {
      console.error("Error updating task status:", error);
      alert("更新状态失败，请重试");
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleOpenForm = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const hasActiveFilters =
    filters.status !== "ALL" ||
    filters.priority !== "ALL" ||
    filters.sortBy !== "createdAt" ||
    filters.sortOrder !== "desc";

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary-600 rounded-xl">
              <CheckSquare className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">任务管理系统</h1>
              <p className="text-gray-500 text-sm">高效管理你的工作与生活</p>
            </div>
          </div>
          <button
            onClick={handleOpenForm}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors shadow-lg shadow-primary-600/20"
          >
            <Plus className="w-5 h-5" />
            新建任务
          </button>
        </div>

        {/* Stats Panel */}
        <StatsPanel stats={stats} isLoading={isStatsLoading} />

        {/* Filters */}
        <TaskFiltersComponent filters={filters} onFilterChange={setFilters} />

        {/* Task List */}
        <div className="bg-white rounded-xl shadow-card p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              任务列表
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({tasks.length})
              </span>
            </h2>
          </div>
          <TaskList
            tasks={tasks}
            isLoading={isLoading}
            hasFilters={hasActiveFilters}
            onEdit={handleEdit}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
            onCreateClick={handleOpenForm}
          />
        </div>
      </div>

      {/* Task Form Modal */}
      <TaskForm
        task={editingTask}
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
      />
    </main>
  );
}
