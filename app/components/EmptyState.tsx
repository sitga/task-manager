"use client";

import { ClipboardList, Plus } from "lucide-react";

interface EmptyStateProps {
  onCreateClick: () => void;
  hasFilters?: boolean;
}

export default function EmptyState({ onCreateClick, hasFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <ClipboardList className="w-10 h-10 text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {hasFilters ? "没有找到匹配的任务" : "还没有任务"}
      </h3>
      <p className="text-gray-500 text-center max-w-sm mb-6">
        {hasFilters
          ? "尝试调整筛选条件，或者创建一个新任务"
          : "开始管理你的任务吧，点击下面的按钮创建第一个任务"}
      </p>
      <button
        onClick={onCreateClick}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
      >
        <Plus className="w-5 h-5" />
        创建任务
      </button>
    </div>
  );
}
