/**
 * API 客户端
 * 封装与后端的 HTTP 请求
 */

const API_BASE = ''; // 使用 next.config.js 中的 rewrites 代理

// ===== 类型定义 =====

export interface Project {
  id: string;
  requirement: string;
  status: string;
  created_at: string;
  updated_at: string;
  files?: Array<{ path: string; content: string }>;
  messages?: Array<{ role: string; content: string; timestamp: string }>;
  metadata?: Record<string, any>;
}

export interface GenerateRequest {
  requirement: string;
  project_name?: string;
}

export interface GenerateResponse {
  project_id: string;
  status: string;
  created_at: string;
}

// ===== API 方法 =====

/**
 * 启动代码生成
 */
export async function startGeneration(
  request: GenerateRequest
): Promise<GenerateResponse> {
  const response = await fetch(`${API_BASE}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: '请求失败' }));
    throw new Error(error.detail || '启动生成失败');
  }

  return response.json();
}

/**
 * 获取项目列表
 */
export async function getProjects(): Promise<Project[]> {
  const response = await fetch(`${API_BASE}/api/projects`);

  if (!response.ok) {
    throw new Error('获取项目列表失败');
  }

  const data = await response.json();
  return data.projects || [];
}

/**
 * 获取项目详情
 */
export async function getProject(projectId: string): Promise<Project> {
  const response = await fetch(`${API_BASE}/api/projects/${projectId}`);

  if (!response.ok) {
    throw new Error('获取项目详情失败');
  }

  return response.json();
}

/**
 * 删除项目
 */
export async function deleteProject(projectId: string): Promise<void> {
  const response = await fetch(`${API_BASE}/api/projects/${projectId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('删除项目失败');
  }
}

/**
 * 创建 SSE 连接，订阅项目生成进度
 */
export function createSSEConnection(projectId: string): EventSource {
  const eventSource = new EventSource(`${API_BASE}/api/stream/${projectId}`);
  return eventSource;
}
