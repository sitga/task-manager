import prisma from '@/lib/prisma';
import { CreateTaskInput, UpdateTaskInput, Task, TaskStatus, TaskPriority } from '@/types';

export class TaskService {
  static async getAllTasks(filters?: {
    status?: TaskStatus;
    priority?: TaskPriority;
    sortBy?: 'createdAt' | 'priority';
    sortOrder?: 'asc' | 'desc';
  }): Promise<Task[]> {
    const where: any = {};
    
    if (filters?.status) {
      where.status = filters.status;
    }
    
    if (filters?.priority) {
      where.priority = filters.priority;
    }

    const orderBy: any = {};
    
    if (filters?.sortBy) {
      orderBy[filters.sortBy] = filters.sortOrder || 'desc';
    } else {
      orderBy.createdAt = 'desc';
    }

    return prisma.task.findMany({
      where,
      orderBy,
    });
  }

  static async getTaskById(id: string): Promise<Task | null> {
    return prisma.task.findUnique({
      where: { id },
    });
  }

  static async createTask(data: CreateTaskInput): Promise<Task> {
    return prisma.task.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
      },
    });
  }

  static async updateTask(id: string, data: UpdateTaskInput): Promise<Task> {
    return prisma.task.update({
      where: { id },
      data,
    });
  }

  static async deleteTask(id: string): Promise<Task> {
    return prisma.task.delete({
      where: { id },
    });
  }

  static async getStatistics() {
    const totalTasks = await prisma.task.count();
    const completedTasks = await prisma.task.count({
      where: { status: 'COMPLETED' },
    });
    
    const priorityCounts = await prisma.task.groupBy({
      by: ['priority'],
      _count: true,
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayTasks = await prisma.task.count({
      where: {
        createdAt: {
          gte: today,
          lt: tomorrow,
        },
      },
    });

    return {
      totalTasks,
      completedTasks,
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      priorityCounts: priorityCounts.reduce((acc, item) => {
        acc[item.priority as TaskPriority] = item._count;
        return acc;
      }, {} as Record<TaskPriority, number>),
      todayTasks,
    };
  }
}