"""
代码生成 API 路由
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

from services.generation import create_project, run_generation_stream

router = APIRouter(prefix="/api/generate", tags=["generate"])


class GenerateRequest(BaseModel):
    """代码生成请求"""
    requirement: str
    project_name: Optional[str] = None


class GenerateResponse(BaseModel):
    """代码生成响应"""
    project_id: str
    status: str
    created_at: str


@router.post("", response_model=GenerateResponse)
async def start_generation(request: GenerateRequest):
    """
    启动代码生成流程
    
    - 创建新项目
    - 启动 LangGraph Agent 编排
    - 返回项目 ID 用于后续查询
    """
    if not request.requirement.strip():
        raise HTTPException(status_code=400, detail="需求不能为空")
    
    result = await create_project(request.requirement)
    
    return GenerateResponse(
        project_id=result["project_id"],
        status=result["status"],
        created_at=result["created_at"],
    )
