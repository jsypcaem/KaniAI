"""Queue management service"""
from datetime import datetime, timedelta
from typing import List, Optional, Dict
from sqlalchemy.orm import Session
from sqlalchemy import desc, and_
from database import QueueItemDB
from models.queue import QueueItem, QueueStats
from config import ESILevel


class QueueManager:
    """Manages patient queue state and operations"""

    def __init__(self):
        """Initialize queue manager"""
        self.connected_clients: set = set()

    def add_to_queue(
        self,
        db: Session,
        triage_result_id: str,
        patient_id: str,
        patient_name: str,
        age: int,
        gender: str,
        esi_level: int,
        department: str,
        primary_complaint: str,
    ) -> QueueItem:
        """Add patient to queue"""

        # Calculate position and wait time
        existing_queue = db.query(QueueItemDB).filter(
            QueueItemDB.status.in_(["waiting", "called"])
        ).all()
        position = len(existing_queue) + 1

        # Calculate estimated wait time (simplified)
        estimated_wait = 5 + (position * 3)  # Base 5 min + 3 min per position

        # Create queue item
        queue_item = QueueItemDB(
            triage_result_id=triage_result_id,
            patient_id=patient_id,
            patient_name=patient_name,
            age=age,
            gender=gender,
            esi_level=esi_level,
            department=department,
            primary_complaint=primary_complaint,
            arrival_time=datetime.utcnow(),
            estimated_wait_time=estimated_wait,
            position_in_queue=position,
            status="waiting",
        )

        db.add(queue_item)
        db.commit()
        db.refresh(queue_item)

        return self._db_to_model(queue_item)

    def get_queue(self, db: Session, department: Optional[str] = None) -> List[QueueItem]:
        """Get current queue, optionally filtered by department"""

        query = db.query(QueueItemDB).filter(
            QueueItemDB.status.in_(["waiting", "called"])
        )

        if department:
            query = query.filter(QueueItemDB.department == department)

        # Order by ESI level (ascending = most urgent first), then by arrival time
        queue_items = query.order_by(
            QueueItemDB.esi_level.asc(),
            QueueItemDB.arrival_time.asc()
        ).all()

        # Update positions
        for idx, item in enumerate(queue_items, 1):
            item.position_in_queue = idx
            db.commit()

        return [self._db_to_model(item) for item in queue_items]

    def get_queue_stats(self, db: Session) -> QueueStats:
        """Get queue statistics"""

        active_queue = db.query(QueueItemDB).filter(
            QueueItemDB.status.in_(["waiting", "called"])
        ).all()

        total_patients = len(active_queue)

        # Calculate average wait time
        if active_queue:
            avg_wait_time = sum(item.estimated_wait_time for item in active_queue) / len(
                active_queue
            )
        else:
            avg_wait_time = 0

        # Count critical patients (ESI 1-2)
        critical_count = len(
            [item for item in active_queue if item.esi_level <= ESILevel.EMERGENT.value]
        )

        return QueueStats(
            total_patients=total_patients,
            avg_wait_time=avg_wait_time,
            critical_count=critical_count,
            accuracy=0.89,  # Mock value
        )

    def update_patient_status(
        self, db: Session, patient_id: str, status: str
    ) -> Optional[QueueItem]:
        """Update patient queue status"""

        queue_item = (
            db.query(QueueItemDB)
            .filter(QueueItemDB.patient_id == patient_id)
            .first()
        )

        if not queue_item:
            return None

        queue_item.status = status

        if status == "called":
            queue_item.called_at = datetime.utcnow()
        elif status == "completed":
            queue_item.completed_at = datetime.utcnow()

        db.commit()
        db.refresh(queue_item)

        return self._db_to_model(queue_item)

    def get_patient_queue_position(self, db: Session, patient_id: str) -> Optional[Dict]:
        """Get patient's queue position and info"""

        queue_item = (
            db.query(QueueItemDB)
            .filter(QueueItemDB.patient_id == patient_id)
            .first()
        )

        if not queue_item:
            return None

        # Get position
        patients_ahead = db.query(QueueItemDB).filter(
            and_(
                QueueItemDB.esi_level < queue_item.esi_level,
                QueueItemDB.status == "waiting",
            )
        ).count()

        patients_same_esi = db.query(QueueItemDB).filter(
            and_(
                QueueItemDB.esi_level == queue_item.esi_level,
                QueueItemDB.arrival_time < queue_item.arrival_time,
                QueueItemDB.status.in_(["waiting", "called"]),
            )
        ).count()

        position = patients_ahead + patients_same_esi + 1

        return {
            "position": position,
            "estimated_wait_time": queue_item.estimated_wait_time,
            "status": queue_item.status,
            "esi_level": queue_item.esi_level,
        }

    def cleanup_old_queue_items(self, db: Session, hours: int = 8):
        """Remove completed queue items older than X hours"""

        cutoff_time = datetime.utcnow() - timedelta(hours=hours)

        old_items = db.query(QueueItemDB).filter(
            and_(
                QueueItemDB.status == "completed",
                QueueItemDB.completed_at < cutoff_time,
            )
        ).all()

        for item in old_items:
            db.delete(item)

        db.commit()

        return len(old_items)

    @staticmethod
    def _db_to_model(db_item: QueueItemDB) -> QueueItem:
        """Convert database model to Pydantic model"""
        return QueueItem(
            triage_result_id=db_item.triage_result_id,
            patient_id=db_item.patient_id,
            patient_name=db_item.patient_name,
            age=db_item.age,
            gender=db_item.gender,
            esi_level=db_item.esi_level,
            department=db_item.department,
            primary_complaint=db_item.primary_complaint,
            arrival_time=db_item.arrival_time,
            estimated_wait_time=db_item.estimated_wait_time,
            position_in_queue=db_item.position_in_queue,
            status=db_item.status,
        )
