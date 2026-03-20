"use client";

import { TaskStats } from "@/app/types";
import {
  CheckCircle2,
  ListTodo,
  AlertCircle,
  Clock,
  TrendingUp,
  Calendar,
} from "lucide-react";

interface StatsPanelProps {
  stats: TaskStats;
  isLoading: boolean;
}

export default function StatsPanel({ stats, isLoading }: StatsPanelProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-card p-4 animate-pulse"
          >
            <div className="h-8 w-16 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 w-20 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const statItems = [
    {
      label: "总任务",
      value: stats.total,
      icon: <ListTodo className="w-5 h-5" />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "已完成",
      value: stats.completed,
      icon: <CheckCircle2 className="w-5 h-5" />,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "完成率",
      value: `${stats.completionRate}%`,
      icon: <TrendingUp className="w-5 h-5" />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "今日新增",
      value: stats.todayTasks,
      icon: <Calendar className="w-5 h-5" />,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="space-y-4 mb-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-card p-4 hover:shadow-soft transition-shadow"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-lg ${item.color}`}>
                {item.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{item.value}</p>
                <p className="text-sm text-gray-500">{item.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-card p-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          优先级分布
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <p className="text-2xl font-bold text-red-600">
              {stats.byPriority.HIGH}
            </p>
            <p className="text-xs text-red-600/70 mt-1">高优先级</p>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-lg">
            <p className="text-2xl font-bold text-yellow-600">
              {stats.byPriority.MEDIUM}
            </p>
            <p className="text-xs text-yellow-600/70 mt-1">中优先级</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">
              {stats.byPriority.LOW}
            </p>
            <p className="text-xs text-green-600/70 mt-1">低优先级</p>
          </div>
        </div>
      </div>
    </div>
  );
}
