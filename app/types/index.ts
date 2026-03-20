export type Status = "TODO" | "IN_PROGRESS" | "DONE";
export type Priority = "LOW" | "MEDIUM" | "HIGH";

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: Status;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: Status;
  priority?: Priority;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: Status;
  priority?: Priority;
}

export interface TaskFilters {
  status?: Status | "ALL";
  priority?: Priority | "ALL";
  sortBy?: "createdAt" | "priority" | "updatedAt";
  sortOrder?: "asc" | "desc";
}

export interface TaskStats {
  total: number;
  completed: number;
  completionRate: number;
  byPriority: {
    HIGH: number;
    MEDIUM: number;
    LOW: number;
  };
  todayTasks: number;
}
