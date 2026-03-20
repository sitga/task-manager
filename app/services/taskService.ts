import { prisma } from "@/lib/prisma";
import { Task, CreateTaskInput, UpdateTaskInput, TaskFilters, TaskStats } from "@/app/types";

const priorityWeight = {
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};

export async function getTasks(filters: TaskFilters = {}): Promise<Task[]> {
  const { status, priority, sortBy = "createdAt", sortOrder = "desc" } = filters;

  const where: any = {};
  if (status && status !== "ALL") {
    where.status = status;
  }
  if (priority && priority !== "ALL") {
    where.priority = priority;
  }

  const tasks = await prisma.task.findMany({
    where,
    orderBy:
      sortBy === "priority"
        ? undefined
        : {
            [sortBy]: sortOrder,
          },
  });

  let result = tasks.map((task) => ({
    ...task,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  }));

  if (sortBy === "priority") {
    result = result.sort((a, b) => {
      const weightA = priorityWeight[a.priority];
      const weightB = priorityWeight[b.priority];
      return sortOrder === "asc" ? weightA - weightB : weightB - weightA;
    });
  }

  return result;
}

export async function getTaskById(id: string): Promise<Task | null> {
  const task = await prisma.task.findUnique({
    where: { id },
  });

  if (!task) return null;

  return {
    ...task,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}

export async function createTask(data: CreateTaskInput): Promise<Task> {
  const task = await prisma.task.create({
    data: {
      title: data.title,
      description: data.description || null,
      status: data.status || "TODO",
      priority: data.priority || "MEDIUM",
    },
  });

  return {
    ...task,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}

export async function updateTask(id: string, data: UpdateTaskInput): Promise<Task> {
  const task = await prisma.task.update({
    where: { id },
    data: {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.priority !== undefined && { priority: data.priority }),
    },
  });

  return {
    ...task,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString(),
  };
}

export async function deleteTask(id: string): Promise<void> {
  await prisma.task.delete({
    where: { id },
  });
}

export async function getTaskStats(): Promise<TaskStats> {
  const tasks = await prisma.task.findMany();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "DONE").length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const byPriority = {
    HIGH: tasks.filter((t) => t.priority === "HIGH").length,
    MEDIUM: tasks.filter((t) => t.priority === "MEDIUM").length,
    LOW: tasks.filter((t) => t.priority === "LOW").length,
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTasks = tasks.filter((t) => {
    const taskDate = new Date(t.createdAt);
    taskDate.setHours(0, 0, 0, 0);
    return taskDate.getTime() === today.getTime();
  }).length;

  return {
    total,
    completed,
    completionRate,
    byPriority,
    todayTasks,
  };
}
