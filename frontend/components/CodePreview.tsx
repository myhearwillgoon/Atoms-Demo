'use client';

import { useState, useEffect } from 'react';
import { FileCode, Folder, ChevronRight, ChevronDown } from 'lucide-react';

interface CodePreviewProps {
  projectId: string | null;
}

interface FileInfo {
  path: string;
  content: string;
}

/**
 * 代码预览组件
 * 展示生成的文件结构和代码内容
 */
export default function CodePreview({ projectId }: CodePreviewProps) {
  const [files, setFiles] = useState<FileInfo[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * 加载项目文件
   */
  useEffect(() => {
    if (!projectId) {
      setFiles([]);
      setSelectedFile(null);
      return;
    }

    const loadFiles = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/projects/${projectId}`);
        if (!response.ok) throw new Error('加载失败');
        const data = await response.json();
        setFiles(data.files || []);
        if (data.files?.length > 0 && !selectedFile) {
          setSelectedFile(data.files[0].path);
        }
      } catch (error) {
        console.error('加载文件失败:', error);
      } finally {
        setLoading(false);
      }
    };

    loadFiles();
  }, [projectId]);

  const currentFile = files.find((f) => f.path === selectedFile);

  return (
    <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm h-full">
      <h2 className="text-lg font-semibold text-slate-900 mb-4">
        代码预览
      </h2>

      {!projectId ? (
        <div className="text-center py-12 text-slate-400">
          <FileCode className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>提交需求后，生成的代码将在这里显示</p>
        </div>
      ) : loading ? (
        <div className="text-center py-12 text-slate-400">
          <p>加载中...</p>
        </div>
      ) : files.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p>暂无生成文件</p>
        </div>
      ) : (
        <div className="flex gap-4">
          {/* 文件列表 */}
          <div className="w-48 flex-shrink-0">
            <div className="space-y-1 max-h-96 overflow-y-auto">
              {files.map((file) => (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file.path)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-left transition-colors ${
                    selectedFile === file.path
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <FileCode className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{file.path}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 代码内容 */}
          <div className="flex-1">
            {currentFile ? (
              <pre className="p-4 rounded-lg bg-slate-900 text-green-400 text-sm overflow-auto max-h-96 font-mono">
                <code>{currentFile.content}</code>
              </pre>
            ) : (
              <p className="text-slate-400 text-center py-8">
                选择一个文件查看代码
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
