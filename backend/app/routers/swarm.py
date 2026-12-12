from datetime import datetime, timezone
from threading import Lock
from typing import Literal
from uuid import uuid4

from fastapi import APIRouter
from pydantic import BaseModel, Field


router = APIRouter(prefix="/swarm", tags=["swarm"])


class SwarmTaskRequest(BaseModel):
    title: str = Field(min_length=3, max_length=120)
    objective: str = Field(min_length=3, max_length=500)
    priority: Literal["low", "normal", "high", "critical"] = "normal"


AGENTS = [
    {"id": "coordinator", "name": "Mission Coordinator", "role": "Decomposes objectives and assigns work", "status": "active"},
    {"id": "risk", "name": "Risk Analyst", "role": "Monitors hazard evidence and thresholds", "status": "active"},
    {"id": "health", "name": "Health Specialist", "role": "Provides offline clinical guidance", "status": "active"},
    {"id": "rescue", "name": "Rescue Operator", "role": "Coordinates volunteers and response", "status": "standby"},
    {"id": "communications", "name": "Communications Agent", "role": "Prepares validated public alerts", "status": "standby"},
]

tasks = []
task_lock = Lock()


def utc_now():
    return datetime.now(timezone.utc).isoformat()


@router.get("/status")
def swarm_status():
    with task_lock:
        active_tasks = sum(1 for task in tasks if task["status"] in {"queued", "executing"})
    return {
        "swarm": "SUPER MONJED",
        "mode": "parallel",
        "agents": AGENTS,
        "active_agents": sum(1 for agent in AGENTS if agent["status"] == "active"),
        "active_tasks": active_tasks,
        "last_updated": utc_now(),
    }


@router.get("/tasks")
def list_tasks():
    with task_lock:
        return {"tasks": list(reversed(tasks))}


@router.post("/tasks")
def create_task(payload: SwarmTaskRequest):
    with task_lock:
        task = {
            "id": str(uuid4()),
            "title": payload.title.strip(),
            "objective": payload.objective.strip(),
            "priority": payload.priority,
            "status": "executing",
            "owner": "Mission Coordinator",
            "created_at": utc_now(),
        }
        tasks.append(task)
        return task
