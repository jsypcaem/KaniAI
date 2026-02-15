"""Database setup and models"""
import uuid
from datetime import datetime
from sqlalchemy import create_engine, Column, String, Integer, Float, DateTime, JSON, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from config import settings

# Create engine
engine = create_engine(
    settings.DATABASE_URL,
    connect_args={"check_same_thread": False},  # Required for SQLite
    echo=settings.DEBUG,
)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for all models
Base = declarative_base()


class PatientDB(Base):
    """Patient database model"""

    __tablename__ = "patients"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    abha_id = Column(String, unique=True, nullable=True, index=True)
    name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String(1), nullable=False)
    phone = Column(String(10), nullable=True)
    email = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class TriageResultDB(Base):
    """Triage result database model"""

    __tablename__ = "triage_results"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    patient_id = Column(String, nullable=False, index=True)
    esi_level = Column(Integer, nullable=False)
    esi_level_confidence = Column(Float, default=0.85)
    department = Column(String, nullable=False)
    symptoms = Column(JSON, nullable=False)  # List of symptoms
    vitals = Column(JSON, nullable=False)  # Vital signs
    pre_existing_conditions = Column(JSON, default=[])
    red_flags = Column(JSON, default=[])
    recommendations = Column(JSON, default=[])
    reasoning_chain = Column(JSON, nullable=False)  # List of reasoning steps
    shap_values = Column(JSON, nullable=False)  # Feature importance
    transcription = Column(JSON, nullable=True)  # Voice transcription
    language = Column(String, default="en")
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class QueueItemDB(Base):
    """Queue item database model"""

    __tablename__ = "queue_items"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    triage_result_id = Column(String, nullable=False, unique=True, index=True)
    patient_id = Column(String, nullable=False, index=True)
    patient_name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String(1), nullable=False)
    esi_level = Column(Integer, nullable=False, index=True)
    department = Column(String, nullable=False, index=True)
    primary_complaint = Column(String, nullable=False)
    arrival_time = Column(DateTime, default=datetime.utcnow, index=True)
    estimated_wait_time = Column(Integer, default=0)
    position_in_queue = Column(Integer, default=0)
    status = Column(String, default="waiting", index=True)  # waiting, called, in_progress, completed
    called_at = Column(DateTime, nullable=True)
    completed_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class AuditLogDB(Base):
    """Audit log for compliance"""

    __tablename__ = "audit_logs"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    patient_id = Column(String, nullable=False, index=True)
    action = Column(String, nullable=False)
    actor = Column(String, nullable=False)  # Staff member or system
    details = Column(JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow, index=True)


# Create all tables
def init_db():
    """Initialize database"""
    Base.metadata.create_all(bind=engine)


# Dependency to get DB session
def get_db():
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
