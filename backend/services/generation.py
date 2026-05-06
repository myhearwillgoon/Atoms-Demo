"""
代码生成管道服务
管理从需求到代码文件的完整生成流程
"""

import json
import uuid
from datetime import datetime
from pathlib import Path
from typing import AsyncGenerator, Dict, Any

from agents.graph import stream_generation
from services.storage import save_project, get_project, list_projects


async def create_project(requirement: str) -> Dict[str, Any]:
    """
    创建新项目并启动生成流程
    
    Args:
        requirement: 用户需求描述
    
    Returns:
        项目基本信息
    """
    project_id = str(uuid.uuid4())[:8]
    
    project = {
        "id": project_id,
        "requirement": requirement,
        "status": "analyzing",
        "created_at": datetime.now().isoformat(),
        "updated_at": datetime.now().isoformat(),
        "files": [],
        "messages": [],
        "metadata": {},
    }
    
    # 保存初始项目
    save_project(project_id, project)
    
    return {
        "project_id": project_id,
        "status": "analyzing",
        "created_at": project["created_at"],
    }


async def run_generation_stream(
    project_id: str, requirement: str
) -> AsyncGenerator[str, None]:
    """
    流式运行代码生成，通过 SSE 推送进度
    
    Args:
        project_id: 项目 ID
        requirement: 用户需求
    
    Yields:
        SSE 格式的事件数据
    """
    async for event in stream_generation(requirement, project_id):
        # 解析事件
        node_name = list(event.keys())[0] if event else "unknown"
        state_update = event.get(node_name, {})
        
        # 构建 SSE 事件
        sse_data = {
            "event": f"node_{node_name}",
            "data": {
                "node": node_name,
                "status": state_update.get("status", "processing"),
                "messages": state_update.get("messages", []),
                "files_count": len(state_update.get("files", [])),
            },
        }
        
        # 更新项目状态
        project = get_project(project_id)
        if project:
            project["status"] = state_update.get("status", project["status"])
            project["updated_at"] = datetime.now().isoformat()
            if state_update.get("messages"):
                project["messages"] = state_update["messages"]
            if state_update.get("files"):
                project["files"] = state_update["files"]
            if state_update.get("metadata"):
                project["metadata"] = state_update["metadata"]
            save_project(project_id, project)
        
        # 发送 SSE 事件
        yield f"data: {json.dumps(sse_data, ensure_ascii=False)}\n\n"
    
    # 发送完成事件
    final_data = {
        "event": "complete",
        "data": {
            "project_id": project_id,
            "status": "complete",
            "message": "代码生成完成",
        },
    }
    yield f"data: {json.dumps(final_data, ensure_ascii=False)}\n\n"
