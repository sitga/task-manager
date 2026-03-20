'use client';

import { TaskPriority } from '@/types';

interface Statistics {
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  priorityCounts: Record<TaskPriority, number>;
  todayTasks: number;
}

interface StatisticsPanelProps {
  statistics: Statistics;
}

export default function StatisticsPanel({ statistics }: StatisticsPanelProps) {
  const stats = [
    {
      label: '完成率',
      value: `${statistics.completionRate}%`,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: '总任务数',
      value: statistics.totalTasks.toString(),
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
    {
      label: '今日新增',
      value: statistics.todayTasks.toString(),
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const priorityStats = [
    {
      label: '高优先级',
      value: statistics.priorityCounts.HIGH || 0,
      color: 'bg-red-500',
    },
    {
      label: '中优先级',
      value: statistics.priorityCounts.MEDIUM || 0,
      color: 'bg-blue-500',
    },
    {
      label: '低优先级',
      value: statistics.priorityCounts.LOW || 0,
      color: 'bg-gray-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`p-3 rounded-xl ${stat.bgColor} ${stat.color}`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}

      <div className="md:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <h3 className="text-sm font-medium text-gray-700 mb-4">各优先级任务分布</h3>
        <div className="grid grid-cols-3 gap-4">
          {priorityStats.map((item, index) => (
            <div key={index} className="text-center">
              <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mx-auto mb-2`}>
                <span className="text-white font-bold text-lg">{item.value}</span>
              </div>
              <p className="text-sm text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}