'use client';

import { TaskPriority } from '@/types';

interface PriorityBadgeProps {
  priority: TaskPriority;
}

const priorityConfig = {
  [TaskPriority.LOW]: {
    label: '低',
    className: 'bg-gray-100 text-gray-800',
  },
  [TaskPriority.MEDIUM]: {
    label: '中',
    className: 'bg-blue-100 text-blue-800',
  },
  [TaskPriority.HIGH]: {
    label: '高',
    className: 'bg-red-100 text-red-800',
  },
};

export default function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = priorityConfig[priority];
  
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${config.className}`}>
      {config.label}
    </span>
  );
}