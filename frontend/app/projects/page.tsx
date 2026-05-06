'use client';

import { useState, useEffect } from 'react';
import ProjectList from '@/components/ProjectList';

/**
 * 项目管理页面 - 项目列表 + 文件浏览器
 */

interface Project {
  id: string;
  requirement: string;
  status: string;
  created_at: string;
  updated_at: string;
  files_count?: number;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  /**
   * 加载项目列表
   */
  const loadProjects = async () => {
    try {
      const response = await fetch('/api/projects');
      if (!response.ok) throw new Error('加载失败');
      const data = await response.json();
      setProjects(data.projects || []);
    } catch (error) {
      console.error('加载项目列表失败:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  /**
   * 选择项目查看详情
   */
  const handleSelectProject = async (project: Project) => {
    try {
      const response = await fetch(`/api/projects/${project.id}`);
      if (!response.ok) throw new Error('加载项目详情失败');
      const data = await response.json();
      setSelectedProject(data);
    } catch (error) {
      console.error('加载项目详情失败:', error);
    }
  };

  /**
   * 删除项目
   */
  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('确定要删除这个项目吗？')) return;
    
    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('删除失败');
      setProjects(projects.filter((p) => p.id !== projectId));
      if (selectedProject?.id === projectId) {
        setSelectedProject(null);
      }
    } catch (error) {
      console.error('删除项目失败:', error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          项目管理
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧: 项目列表 */}
          <div className="lg:col-span-1">
            <ProjectList
              projects={projects}
              loading={loading}
              selectedId={selectedProject?.id || null}
              onSelect={handleSelectProject}
              onDelete={handleDeleteProject}
              onRefresh={loadProjects}
            />
          </div>

          {/* 右侧: 项目详情 */}
          <div className="lg:col-span-2">
            {selectedProject ? (
              <div className="p-6 rounded-xl bg-white border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  项目详情
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-slate-500">项目 ID</label>
                    <p className="text-slate-900 font-mono">{selectedProject.id}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-500">需求</label>
                    <p className="text-slate-900">{selectedProject.requirement}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-500">状态</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      selectedProject.status === 'complete'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {selectedProject.status}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-500">创建时间</label>
                    <p className="text-slate-900">
                      {new Date(selectedProject.created_at).toLocaleString('zh-CN')}
                    </p>
                  </div>
                  {selectedProject.files && (
                    <div>
                      <label className="text-sm font-medium text-slate-500">生成文件</label>
                      <div className="mt-2 space-y-1">
                        {(selectedProject.files as any[]).map((file: any, i: number) => (
                          <div
                            key={i}
                            className="p-3 rounded-lg bg-slate-50 border border-slate-100 font-mono text-sm"
                          >
                            {file.path}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-12 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <p className="text-slate-500">
                  选择一个项目查看详情
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
