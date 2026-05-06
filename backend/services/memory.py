"""
记忆系统集成服务
集成 memory-lancedb-pro，管理用户偏好和历史决策
"""

import json
from pathlib import Path
from typing import Dict, List, Optional, Any
from datetime import datetime

from config import MEMORY_DIR


class MemoryService:
    """
    记忆服务 - 本地文件存储版本
    
    TODO: 集成 memory-lancedb-pro 实现向量检索
    当前使用本地 JSON 文件作为过渡方案
    """
    
    def __init__(self):
        self.preferences_file = MEMORY_DIR / "preferences.json"
        self.decisions_file = MEMORY_DIR / "decisions.json"
        self.history_file = MEMORY_DIR / "history.json"
        
        # 确保目录存在
        MEMORY_DIR.mkdir(parents=True, exist_ok=True)
    
    # ===== 用户偏好 =====
    
    def get_preferences(self, user_id: str = "default") -> Dict[str, Any]:
        """获取用户偏好"""
        if self.preferences_file.exists():
            with open(self.preferences_file, "r", encoding="utf-8") as f:
                data = json.load(f)
                return data.get(user_id, {})
        return {}
    
    def save_preference(self, user_id: str, key: str, value: Any) -> None:
        """保存单个用户偏好"""
        data = {}
        if self.preferences_file.exists():
            with open(self.preferences_file, "r", encoding="utf-8") as f:
                data = json.load(f)
        
        if user_id not in data:
            data[user_id] = {}
        
        data[user_id][key] = {
            "value": value,
            "updated_at": datetime.now().isoformat(),
        }
        
        with open(self.preferences_file, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    
    # ===== 历史决策 =====
    
    def save_decision(self, decision: Dict[str, Any]) -> None:
        """
        保存决策记录
        
        Args:
            decision: {
                "project_id": "...",
                "context": "...",
                "decision": "...",
                "reasoning": "...",
            }
        """
        decisions = []
        if self.decisions_file.exists():
            with open(self.decisions_file, "r", encoding="utf-8") as f:
                decisions = json.load(f)
        
        decision["created_at"] = datetime.now().isoformat()
        decisions.append(decision)
        
        with open(self.decisions_file, "w", encoding="utf-8") as f:
            json.dump(decisions, f, ensure_ascii=False, indent=2)
    
    def get_decisions(self, project_id: Optional[str] = None) -> List[Dict[str, Any]]:
        """获取决策记录，可按项目过滤"""
        if not self.decisions_file.exists():
            return []
        
        with open(self.decisions_file, "r", encoding="utf-8") as f:
            decisions = json.load(f)
        
        if project_id:
            decisions = [d for d in decisions if d.get("project_id") == project_id]
        
        return decisions
    
    # ===== 历史记录 =====
    
    def add_history(self, entry: Dict[str, Any]) -> None:
        """添加历史记录"""
        history = []
        if self.history_file.exists():
            with open(self.history_file, "r", encoding="utf-8") as f:
                history = json.load(f)
        
        entry["timestamp"] = datetime.now().isoformat()
        history.append(entry)
        
        with open(self.history_file, "w", encoding="utf-8") as f:
            json.dump(history, f, ensure_ascii=False, indent=2)
    
    def get_history(self, limit: int = 50) -> List[Dict[str, Any]]:
        """获取最近的历史记录"""
        if not self.history_file.exists():
            return []
        
        with open(self.history_file, "r", encoding="utf-8") as f:
            history = json.load(f)
        
        return history[-limit:]


# 全局实例
memory_service = MemoryService()
