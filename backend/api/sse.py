"""
SSE (Server-Sent Events) 实时流 API 路由
用于推送代码生成进度到前端
"""

import json
from fastapi import APIRouter, HTTPException
from sse_starlette.sse import EventSourceResponse
from typing import AsyncGenerator

from services.generation import run_generation_stream, create_project
from services.storage import get_project

router = APIRouter(prefix="/api/stream", tags=["stream"])


@router.get("/{project_id}")
async def stream_project(project_id: str):
    """
    SSE 实时流 - 推送项目生成进度
    
    前端使用 EventSource 连接此端点，接收实时事件:
    - node_analyze: 需求分析完成
    - node_design: 架构设计完成
    - node_generate: 代码生成完成
    - node_review: 代码审查完成
    - complete: 全部完成
    """
    project = get_project(project_id)
    if not project:
        raise HTTPException(status_code=404, detail=f"项目 {project_id} 不存在")
    
    async def event_generator() -> AsyncGenerator[str, None]:
        async for event in run_generation_stream(project_id, project["requirement"]):
            yield event
    
    return EventSourceResponse(event_generator())
