"""Queue endpoints"""
from fastapi import APIRouter, Depends, WebSocket, WebSocketDisconnect, Query
from sqlalchemy.orm import Session
from datetime import datetime
import json
from typing import List

from database import get_db
from models.queue import QueueResponse
from services.queue_manager import QueueManager

router = APIRouter(prefix="/api", tags=["queue"])
queue_manager = QueueManager()


@router.get("/queue", response_model=QueueResponse)
async def get_queue(
    department: str = Query(None, description="Filter by department"),
    db: Session = Depends(get_db),
):
    """
    Get current patient queue

    Optional: ?department=CARDIOLOGY to filter by department
    """

    queue_items = queue_manager.get_queue(db, department)
    stats = queue_manager.get_queue_stats(db)

    return QueueResponse(
        queue=queue_items,
        stats=stats,
        timestamp=datetime.utcnow(),
    )


class ConnectionManager:
    """Manage WebSocket connections for real-time queue updates"""

    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: dict):
        """Broadcast message to all connected clients"""
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception as e:
                print(f"Error broadcasting: {e}")


manager = ConnectionManager()


@router.websocket("/ws/queue")
async def websocket_queue(websocket: WebSocket, db: Session = Depends(get_db)):
    """
    WebSocket endpoint for real-time queue updates

    Client can send: {"type": "SUBSCRIBE", "department": "CARDIOLOGY"}
    Server sends: {"type": "QUEUE_UPDATE", "queue": [...], "stats": {...}}
    """

    await manager.connect(websocket)
    department_filter = None

    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)

            if message.get("type") == "SUBSCRIBE":
                department_filter = message.get("department")

                # Send initial queue state
                queue_items = queue_manager.get_queue(db, department_filter)
                stats = queue_manager.get_queue_stats(db)

                await websocket.send_json({
                    "type": "QUEUE_UPDATE",
                    "queue": [q.dict() for q in queue_items],
                    "stats": stats.dict(),
                    "timestamp": datetime.utcnow().isoformat(),
                })

    except WebSocketDisconnect:
        manager.disconnect(websocket)
    except Exception as e:
        print(f"WebSocket error: {e}")
        manager.disconnect(websocket)


async def broadcast_queue_update(db: Session, department: str = None):
    """Broadcast queue update to all connected clients"""
    queue_items = queue_manager.get_queue(db, department)
    stats = queue_manager.get_queue_stats(db)

    await manager.broadcast({
        "type": "QUEUE_UPDATE",
        "queue": [q.dict() for q in queue_items],
        "stats": stats.dict(),
        "timestamp": datetime.utcnow().isoformat(),
    })
