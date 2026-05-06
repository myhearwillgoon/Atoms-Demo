"""
项目管理 API 路由
"""

from fastapi import APIRouter, HTTPException
from typing import List, Optional

from services.storage import list_projects, get_project, delete_project

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("")
async def get_projects():
    """获取所有项目列表"""
    projects = list_projects()
    return {"projects": projects, "total": len(projects)}


@router.get("/{project_id}")
async def get_project_detail(project_id: str):
    """获取项目详情"""
    project = get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail=f"项目 {project_id} 不存在")
    return project


@router.delete("/{project_id}")
async def delete_project_by_id(project_id: str):
    """删除项目"""
    if not delete_project(project_id):
        raise HTTPException(status_code=404, detail=f"项目 {project_id} 不存在")
    return {"message": f"项目 {project_id} 已删除"}
