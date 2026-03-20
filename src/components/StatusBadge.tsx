'use client';

import { TaskStatus } from '@/types';

interface StatusBadgeProps {
  status: TaskStatus;
}

const statusConfig = {
  [TaskStatus.PENDING]: {
    label: '待处理',
    className: 'bg-yellow-100 text-yellow-800',
  },
  [TaskStatus.IN_PROGRESS]: {
    label: '进行中',
    className: 'bg-blue-100 text-blue-800',
  },
  [TaskStatus.COMPLETED]: {
    label: '已完成',
    className: 'bg-green-100 text-green-800',
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${config.className}`}>
      {config.label}
    </span>
  );
}