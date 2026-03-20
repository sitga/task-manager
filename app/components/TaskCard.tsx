"use client";

import { Task, Status, Priority } from "@/app/types";
import {
  Calendar,
  Clock,
  Edit2,
  Trash2,
  CheckCircle2,
  Circle,
  PlayCircle,
  AlertCircle,
} from "lucide-react";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
}

const statusConfig: Record<
  Status,
  { label: string; icon: React.ReactNode; color: string; bgColor: string }
> = {
  TODO: {
    label: "待处理",
    icon: <Circle className="w-4 h-4" />,
    color: "text-gray-600",
    bgColor: "bg-gray-100",
  },
  IN_PROGRESS: {
    label: "进行中",
    icon: <PlayCircle className="w-4 h-4" />,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  DONE: {
    label: "已完成",
    icon: <CheckCircle2 className="w-4 h-4" />,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
};

const priorityConfig: Record<
  Priority,
  { label: string; color: string; bgColor: string; icon: React.ReactNode }
> = {
  HIGH: {
    label: "高优先级",
    color: "text-red-600",
    bgColor: "bg-red-100",
    icon: <AlertCircle className="w-3 h-3" />,
  },
  MEDIUM: {
    label: "中优先级",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
    icon: <AlertCircle className="w-3 h-3" />,
  },
  LOW: {
    label: "低优先级",
    color: "text-green-600",
    bgColor: "bg-green-100",
    icon: <AlertCircle className="w-3 h-3" />,
  },
};

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: TaskCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const nextStatus = (currentStatus: Status): Status => {
    const statusFlow: Record<Status, Status> = {
      TODO: "IN_PROGRESS",
      IN_PROGRESS: "DONE",
      DONE: "TODO",
    };
    return statusFlow[currentStatus];
  };

  return (
    <div className="group bg-white rounded-xl shadow-card hover:shadow-soft transition-all duration-300 p-5 border border-gray-100">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3
              className={`font-semibold text-gray-900 truncate ${
                task.status === "DONE" ? "line-through text-gray-500" : ""
              }`}
            >
              {task.title}
            </h3>
          </div>

          {task.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onStatusChange(task.id, nextStatus(task.status))}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                statusConfig[task.status].bgColor
              } ${statusConfig[task.status].color} hover:opacity-80`}
            >
              {statusConfig[task.status].icon}
              {statusConfig[task.status].label}
            </button>

            <span
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                priorityConfig[task.priority].bgColor
              } ${priorityConfig[task.priority].color}`}
            >
              {priorityConfig[task.priority].icon}
              {priorityConfig[task.priority].label}
            </span>

            <span className="inline-flex items-center gap-1 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              {formatDate(task.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="编辑"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="删除"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
