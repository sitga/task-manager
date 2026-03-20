import { z } from 'zod'

export const TaskStatusEnum = z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED'])
export const TaskPriorityEnum = z.enum(['LOW', 'MEDIUM', 'HIGH'])

export const createTaskSchema = z.object({
  title: z.string().min(1, '标题不能为空').max(100, '标题最多100个字符'),
  description: z.string().max(500, '描述最多500个字符').optional(),
  status: TaskStatusEnum.optional(),
  priority: TaskPriorityEnum.optional(),
})

export const updateTaskSchema = z.object({
  title: z.string().min(1, '标题不能为空').max(100, '标题最多100个字符').optional(),
  description: z.string().max(500, '描述最多500个字符').optional(),
  status: TaskStatusEnum.optional(),
  priority: TaskPriorityEnum.optional(),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
export type TaskStatus = z.infer<typeof TaskStatusEnum>
export type TaskPriority = z.infer<typeof TaskPriorityEnum>

export interface Task {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  createdAt: Date | string
  updatedAt: Date | string
}

export const statusLabels: Record<TaskStatus, string> = {
  PENDING: '待处理',
  IN_PROGRESS: '进行中',
  COMPLETED: '已完成',
}

export const priorityLabels: Record<TaskPriority, string> = {
  LOW: '低',
  MEDIUM: '中',
  HIGH: '高',
}
