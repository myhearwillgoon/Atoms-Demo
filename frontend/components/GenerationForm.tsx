'use client';

import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface GenerationFormProps {
  onSubmit: (requirement: string) => void;
  status: string;
}

/**
 * 代码生成表单组件
 * 用户输入需求描述，提交到后端启动生成流程
 */
export default function GenerationForm({ onSubmit, status }: GenerationFormProps) {
  const [requirement, setRequirement] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!requirement.trim() || isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      await onSubmit(requirement);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 示例需求
  const examples = [
    '创建一个待办事项应用，支持添加、删除、标记完成',
    '构建一个博客系统，包含文章列表和详情页',
    '开发一个天气查询应用，显示当前天气和预报',
  ];

  return (
    <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">
        输入你的需求
      </h2>

      <form onSubmit={handleSubmit}>
        <textarea
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          placeholder="描述你想要生成的应用，例如：创建一个待办事项应用..."
          className="w-full h-40 p-4 rounded-lg border border-slate-200 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 placeholder:text-slate-400"
          disabled={isSubmitting || status === 'generating'}
        />

        <button
          type="submit"
          disabled={isSubmitting || !requirement.trim() || status === 'generating'}
          className="mt-4 w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              提交中...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              开始生成
            </>
          )}
        </button>
      </form>

      {/* 示例需求 */}
      <div className="mt-6">
        <p className="text-sm text-slate-500 mb-2">试试这些示例：</p>
        <div className="space-y-2">
          {examples.map((example, i) => (
            <button
              key={i}
              onClick={() => setRequirement(example)}
              disabled={status === 'generating'}
              className="w-full text-left p-3 rounded-lg bg-slate-50 border border-slate-100 text-sm text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
