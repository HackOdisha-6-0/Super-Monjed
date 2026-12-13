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


class FleetUnitRequest(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    unit_type: Literal["robot", "volunteer", "medical", "drone"] = "volunteer"
    zone: str = Field(min_length=2, max_length=20)


AGENTS = [
    {"id": "coordinator", "name": "Mission Coordinator", "role": "Decomposes objectives and assigns work", "status": "active"},
    {"id": "risk", "name": "Risk Analyst", "role": "Monitors hazard evidence and thresholds", "status": "active"},
    {"id": "health", "name": "Health Specialist", "role": "Provides offline clinical guidance", "status": "active"},
    {"id": "rescue", "name": "Rescue Operator", "role": "Coordinates volunteers and response", "status": "standby"},
    {"id": "communications", "name": "Communications Agent", "role": "Prepares validated public alerts", "status": "standby"},
]

tasks = []
fleet = [
    {"id": "SR-01", "name": "Rescue Rover Alpha", "unit_type": "robot", "zone": "KE", "status": "standby", "health": 96},
    {"id": "SR-02", "name": "Medical Drone Delta", "unit_type": "drone", "zone": "EG", "status": "standby", "health": 92},
    {"id": "SV-104", "name": "Volunteer Team North", "unit_type": "volunteer", "zone": "KE", "status": "available", "health": 100},
]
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
        "fleet": list(fleet),
        "extension": {
            "chrome": "available",
            "vscode": "available",
        },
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
            "assigned_agent": (
                "Health Specialist"
                if payload.priority == "critical"
                else "Risk Analyst"
                if any(word in payload.objective.lower() for word in ("flood", "earthquake", "risk"))
                else "Mission Coordinator"
            ),
            "created_at": utc_now(),
        }
        tasks.append(task)
        return task


@router.get("/fleet")
def list_fleet():
    with task_lock:
        return {"fleet": list(fleet)}


@router.post("/fleet")
def create_fleet_unit(payload: FleetUnitRequest):
    with task_lock:
        unit = {
            "id": f"SU-{len(fleet) + 1:03d}",
            "name": payload.name.strip(),
            "unit_type": payload.unit_type,
            "zone": payload.zone.strip().upper(),
            "status": "standby",
            "health": 100,
        }
        fleet.append(unit)
        return unit


@router.patch("/tasks/{task_id}")
def update_task(task_id: str, status: Literal["queued", "executing", "completed", "cancelled"]):
    with task_lock:
        for task in tasks:
            if task["id"] == task_id:
                task["status"] = status
                task["updated_at"] = utc_now()
                return task
    return {"detail": "Task not found", "status_code": 404}
