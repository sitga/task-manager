"use client";

import { Task, Status } from "@/app/types";
import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";
import LoadingState from "./LoadingState";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  hasFilters: boolean;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
  onCreateClick: () => void;
}

export default function TaskList({
  tasks,
  isLoading,
  hasFilters,
  onEdit,
  onDelete,
  onStatusChange,
  onCreateClick,
}: TaskListProps) {
  if (isLoading) {
    return <LoadingState />;
  }

  if (tasks.length === 0) {
    return <EmptyState onCreateClick={onCreateClick} hasFilters={hasFilters} />;
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}
