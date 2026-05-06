'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import GenerationForm from '@/components/GenerationForm';
import CodePreview from '@/components/CodePreview';

/**
 * 生成页面 - 需求输入 + 实时进度 + 代码预览
 */
export default function GeneratePage() {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('idle');
  const router = useRouter();

  /**
   * 处理表单提交
   */
  const handleSubmit = async (requirement: string) => {
    setStatus('submitting');
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requirement }),
      });
      
      if (!response.ok) throw new Error('生成请求失败');
      
      const data = await response.json();
      setProjectId(data.project_id);
      setStatus('generating');
    } catch (error) {
      console.error('提交失败:', error);
      setStatus('error');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          代码生成
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 左侧: 生成表单 */}
          <div>
            <GenerationForm
              onSubmit={handleSubmit}
              status={status}
            />

            {/* 实时进度 */}
            {projectId && status === 'generating' && (
              <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-3">生成进度</h3>
                <div className="space-y-2">
                  {['需求分析', '架构设计', '代码生成', '代码审查'].map((step) => (
                    <div key={step} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
                      <span className="text-slate-700">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 完成状态 */}
            {status === 'complete' && (
              <div className="mt-6 p-4 rounded-lg bg-green-50 border border-green-200">
                <p className="text-green-700 font-medium">
                  ✅ 代码生成完成！
                </p>
                <button
                  onClick={() => router.push(`/projects`)}
                  className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  查看项目
                </button>
              </div>
            )}
          </div>

          {/* 右侧: 代码预览 */}
          <div>
            <CodePreview projectId={projectId} />
          </div>
        </div>
      </div>
    </div>
  );
}
