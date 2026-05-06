'use client';

import { FolderOpen, Trash2, RefreshCw, Clock } from 'lucide-react';

interface Project {
  id: string;
  requirement: string;
  status: string;
  created_at: string;
}

interface ProjectListProps {
  projects: Project[];
  loading: boolean;
  selectedId: string | null;
  onSelect: (project: Project) => void;
  onDelete: (projectId: string) => void;
  onRefresh: () => void;
}

/**
 * 项目列表组件
 * 展示所有项目，支持选择、删除和刷新
 */
export default function ProjectList({
  projects,
  loading,
  selectedId,
  onSelect,
  onDelete,
  onRefresh,
}: ProjectListProps) {
  return (
    <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          项目列表
        </h2>
        <button
          onClick={onRefresh}
          className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          title="刷新"
        >
          <RefreshCw className={`w-4 h-4 text-slate-500 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8 text-slate-400">
          <RefreshCw className="w-8 h-8 mx-auto mb-2 animate-spin" />
          <p>加载中...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-8 text-slate-400">
          <FolderOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>暂无项目</p>
          <p className="text-sm mt-1">
            前往 <a href="/generate" className="text-blue-600 hover:underline">代码生成</a> 创建第一个项目
          </p>
        </div>
      ) : (
        <div className="space-y-2 max-h-[600px] overflow-y-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`p-4 rounded-lg border transition-colors cursor-pointer ${
                selectedId === project.id
                  ? 'bg-blue-50 border-blue-200'
                  : 'bg-white border-slate-100 hover:bg-slate-50'
              }`}
              onClick={() => onSelect(project)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {project.requirement}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      project.status === 'complete'
                        ? 'bg-green-100 text-green-700'
                        : project.status === 'generating' || project.status === 'analyzing'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {project.status}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      {new Date(project.created_at).toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(project.id);
                  }}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
                  title="删除项目"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
