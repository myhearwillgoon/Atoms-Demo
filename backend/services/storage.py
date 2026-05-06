"""
本地文件存储服务
使用本地文件夹存储项目文件、配置和生成结果
"""

import json
from pathlib import Path
from typing import Dict, List, Optional, Any
from datetime import datetime

from config import DATA_DIR


def _get_project_dir(project_id: str) -> Path:
    """获取项目存储目录"""
    return DATA_DIR / "projects" / project_id


def _get_projects_file(project_id: str) -> Path:
    """获取项目元数据文件路径"""
    return _get_project_dir(project_id) / "project.json"


def _get_files_dir(project_id: str) -> Path:
    """获取项目生成文件目录"""
    return _get_project_dir(project_id) / "files"


# ===== 项目元数据操作 =====

def save_project(project_id: str, project_data: Dict[str, Any]) -> None:
    """
    保存项目元数据到本地 JSON 文件
    
    Args:
        project_id: 项目 ID
        project_data: 项目数据字典
    """
    project_dir = _get_project_dir(project_id)
    project_dir.mkdir(parents=True, exist_ok=True)
    
    projects_file = _get_projects_file(project_id)
    with open(projects_file, "w", encoding="utf-8") as f:
        json.dump(project_data, f, ensure_ascii=False, indent=2)


def get_project(project_id: str) -> Optional[Dict[str, Any]]:
    """
    读取项目元数据
    
    Args:
        project_id: 项目 ID
    
    Returns:
        项目数据字典，不存在则返回 None
    """
    projects_file = _get_projects_file(project_id)
    if not projects_file.exists():
        return None
    
    with open(projects_file, "r", encoding="utf-8") as f:
        return json.load(f)


def list_projects() -> List[Dict[str, Any]]:
    """
    列出所有项目
    
    Returns:
        项目列表
    """
    projects_dir = DATA_DIR / "projects"
    if not projects_dir.exists():
        return []
    
    projects = []
    for project_dir in projects_dir.iterdir():
        if project_dir.is_dir():
            project_file = project_dir / "project.json"
            if project_file.exists():
                with open(project_file, "r", encoding="utf-8") as f:
                    projects.append(json.load(f))
    
    # 按创建时间倒序排列
    projects.sort(key=lambda p: p.get("created_at", ""), reverse=True)
    return projects


def delete_project(project_id: str) -> bool:
    """
    删除项目
    
    Args:
        project_id: 项目 ID
    
    Returns:
        是否成功删除
    """
    import shutil
    project_dir = _get_project_dir(project_id)
    if project_dir.exists():
        shutil.rmtree(project_dir)
        return True
    return False


# ===== 生成文件操作 =====

def save_generated_files(project_id: str, files: List[Dict[str, str]]) -> None:
    """
    保存生成的代码文件到本地
    
    Args:
        project_id: 项目 ID
        files: 文件列表 [{"path": "...", "content": "..."}]
    """
    files_dir = _get_files_dir(project_id)
    files_dir.mkdir(parents=True, exist_ok=True)
    
    for file_info in files:
        file_path = files_dir / file_info["path"]
        file_path.parent.mkdir(parents=True, exist_ok=True)
        
        with open(file_path, "w", encoding="utf-8") as f:
            f.write(file_info.get("content", ""))


def get_generated_files(project_id: str) -> List[Dict[str, str]]:
    """
    获取项目的所有生成文件
    
    Args:
        project_id: 项目 ID
    
    Returns:
        文件列表
    """
    files_dir = _get_files_dir(project_id)
    if not files_dir.exists():
        return []
    
    files = []
    for file_path in files_dir.rglob("*"):
        if file_path.is_file():
            relative_path = str(file_path.relative_to(files_dir))
            with open(file_path, "r", encoding="utf-8") as f:
                files.append({
                    "path": relative_path,
                    "content": f.read(),
                })
    
    return files
