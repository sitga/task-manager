'use client'

import { TaskStatus, TaskPriority } from '@/lib/validations/task'

interface FilterBarProps {
  statusFilter: TaskStatus | 'ALL'
  priorityFilter: TaskPriority | 'ALL'
  sortBy: 'createdAt' | 'priority'
  sortOrder: 'asc' | 'desc'
  onStatusChange: (status: TaskStatus | 'ALL') => void
  onPriorityChange: (priority: TaskPriority | 'ALL') => void
  onSortByChange: (sortBy: 'createdAt' | 'priority') => void
  onSortOrderChange: (order: 'asc' | 'desc') => void
  onReset: () => void
}

export default function FilterBar({
  statusFilter,
  priorityFilter,
  sortBy,
  sortOrder,
  onStatusChange,
  onPriorityChange,
  onSortByChange,
  onSortOrderChange,
  onReset,
}: FilterBarProps) {
  const hasFilters = statusFilter !== 'ALL' || priorityFilter !== 'ALL'

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-600 whitespace-nowrap">状态:</label>
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value as TaskStatus | 'ALL')}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="ALL">全部</option>
              <option value="PENDING">待处理</option>
              <option value="IN_PROGRESS">进行中</option>
              <option value="COMPLETED">已完成</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-600 whitespace-nowrap">优先级:</label>
            <select
              value={priorityFilter}
              onChange={(e) => onPriorityChange(e.target.value as TaskPriority | 'ALL')}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="ALL">全部</option>
              <option value="HIGH">高</option>
              <option value="MEDIUM">中</option>
              <option value="LOW">低</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-600 whitespace-nowrap">排序:</label>
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as 'createdAt' | 'priority')}
              className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="createdAt">创建时间</option>
              <option value="priority">优先级</option>
            </select>
            <button
              onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              title={sortOrder === 'asc' ? '升序' : '降序'}
            >
              {sortOrder === 'asc' ? (
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
                </svg>
              )}
            </button>
          </div>

          {hasFilters && (
            <button
              onClick={onReset}
              className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              重置
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
