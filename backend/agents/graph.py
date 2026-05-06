"""
LangGraph 状态机定义
定义 Agent 的工作流程和状态流转
"""

from typing import TypedDict, List, Dict, Any, Optional
from langgraph.graph import StateGraph, END

from .nodes import analyze_requirement, design_architecture, generate_code, review_code


# ===== 状态定义 =====
class AgentState(TypedDict):
    """Agent 状态 - 贯穿整个代码生成流程"""
    
    # 输入
    requirement: str              # 用户需求描述
    project_id: str               # 项目唯一标识
    
    # 流程状态
    status: str                   # analyzing → analyzed → designed → generated → complete
    
    # 输出
    files: List[Dict]             # 生成的文件列表
    messages: List[Dict]          # 消息历史 (用于 SSE 推送)
    metadata: Dict[str, Any]      # 元数据 (分析结果、架构设计、审查报告等)


# ===== 构建工作流 =====
workflow = StateGraph(AgentState)

# 添加节点
workflow.add_node("analyze", analyze_requirement)
workflow.add_node("design", design_architecture)
workflow.add_node("generate", generate_code)
workflow.add_node("review", review_code)

# 设置入口点
workflow.set_entry_point("analyze")

# 定义边 (线性流程)
workflow.add_edge("analyze", "design")
workflow.add_edge("design", "generate")
workflow.add_edge("generate", "review")
workflow.add_edge("review", END)

# 编译图
app = workflow.compile()


# ===== 便捷调用函数 =====
async def run_generation(requirement: str, project_id: str) -> dict:
    """
    运行代码生成流程
    
    Args:
        requirement: 用户需求描述
        project_id: 项目唯一标识
    
    Returns:
        最终状态字典
    """
    initial_state = AgentState(
        requirement=requirement,
        project_id=project_id,
        status="analyzing",
        files=[],
        messages=[],
        metadata={},
    )
    
    # 运行图
    result = await app.ainvoke(initial_state)
    return result


async def stream_generation(requirement: str, project_id: str):
    """
    流式运行代码生成流程 (用于 SSE)
    
    Yields:
        每个节点执行后的状态更新
    """
    initial_state = AgentState(
        requirement=requirement,
        project_id=project_id,
        status="analyzing",
        files=[],
        messages=[],
        metadata={},
    )
    
    async for event in app.astream(initial_state):
        yield event
