'use client'

import { useState, useEffect, useCallback } from 'react'
import { Task, TaskStatus, TaskPriority, CreateTaskInput, UpdateTaskInput } from '@/lib/validations/task'
import TaskCard from './TaskCard'
import TaskForm from './TaskForm'
import FilterBar from './FilterBar'
import StatsCards from './StatsCards'
import Loading from './Loading'
import EmptyState from './EmptyState'

interface Stats {
  totalTasks: number
  completedTasks: number
  pendingTasks: number
  inProgressTasks: number
  highPriorityTasks: number
  mediumPriorityTasks: number
  lowPriorityTasks: number
  todayTasks: number
  completionRate: number
}

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [stats, setStats] = useState<Stats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [statusFilter, setStatusFilter] = useState<TaskStatus | 'ALL'>('ALL')
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | 'ALL'>('ALL')
  const [sortBy, setSortBy] = useState<'createdAt' | 'priority'>('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  const fetchTasks = useCallback(async () => {
    try {
      const params = new URLSearchParams()
      if (statusFilter !== 'ALL') params.append('status', statusFilter)
      if (priorityFilter !== 'ALL') params.append('priority', priorityFilter)
      params.append('sortBy', sortBy)
      params.append('sortOrder', sortOrder)

      const response = await fetch(`/api/tasks?${params.toString()}`)
      if (!response.ok) throw new Error('获取任务失败')
      const data = await response.json()
      setTasks(data)
    } catch (error) {
      console.error('获取任务失败:', error)
    }
  }, [statusFilter, priorityFilter, sortBy, sortOrder])

  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch('/api/stats')
      if (!response.ok) throw new Error('获取统计失败')
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('获取统计失败:', error)
    }
  }, [])

  const loadData = useCallback(async () => {
    setIsLoading(true)
    await Promise.all([fetchTasks(), fetchStats()])
    setIsLoading(false)
  }, [fetchTasks, fetchStats])

  useEffect(() => {
    loadData()
  }, [loadData])

  const handleCreateTask = async (data: CreateTaskInput) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('创建任务失败')
      setShowForm(false)
      await loadData()
    } catch (error) {
      console.error('创建任务失败:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleUpdateTask = async (data: UpdateTaskInput) => {
    if (!editingTask) return
    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/tasks/${editingTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('更新任务失败')
      setShowForm(false)
      setEditingTask(null)
      await loadData()
    } catch (error) {
      console.error('更新任务失败:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteTask = async (id: string) => {
    if (!confirm('确定要删除这个任务吗？')) return
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('删除任务失败')
      await loadData()
    } catch (error) {
      console.error('删除任务失败:', error)
    }
  }

  const handleStatusChange = async (id: string, status: TaskStatus) => {
    try {
      const response = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      if (!response.ok) throw new Error('更新状态失败')
      await loadData()
    } catch (error) {
      console.error('更新状态失败:', error)
    }
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const handleFormSubmit = (data: CreateTaskInput | UpdateTaskInput) => {
    if (editingTask) {
      return handleUpdateTask(data)
    }
    return handleCreateTask(data as CreateTaskInput)
  }

  const handleFormCancel = () => {
    setShowForm(false)
    setEditingTask(null)
  }

  const handleResetFilters = () => {
    setStatusFilter('ALL')
    setPriorityFilter('ALL')
    setSortBy('createdAt')
    setSortOrder('desc')
  }

  if (isLoading) {
    return <Loading />
  }

  return (
    <div className="space-y-6">
      {stats && <StatsCards stats={stats} />}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-xl font-bold text-gray-900">任务列表</h2>
        <button
          onClick={() => {
            setEditingTask(null)
            setShowForm(true)
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          新建任务
        </button>
      </div>

      <FilterBar
        statusFilter={statusFilter}
        priorityFilter={priorityFilter}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
        onSortByChange={setSortBy}
        onSortOrderChange={setSortOrder}
        onReset={handleResetFilters}
      />

      {tasks.length === 0 ? (
        <EmptyState onAddTask={() => setShowForm(true)} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          isLoading={isSubmitting}
        />
      )}
    </div>
  )
}
