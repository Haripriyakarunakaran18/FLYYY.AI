import json
import time
import uuid
from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.models import AgentRun, TraceEvent


class TracingService:
    """
    Handles creation and persistence of agent execution traces.
    """

    def __init__(self, db: Session):
        self.db = db

    def start_run(self, user_request: str) -> AgentRun:
        """
        Create a new agent execution.
        """

        run = AgentRun(
            id=str(uuid.uuid4()),
            user_request=user_request,
            started_at=datetime.now(timezone.utc),
            status="running",
        )

        self.db.add(run)
        self.db.commit()
        self.db.refresh(run)

        return run

    def record_event(
        self,
        run_id: str,
        sequence_number: int,
        action_type: str,
        name: str,
        *,
        parent_event_id: str | None = None,
        model: str | None = None,
        service: str | None = None,
        input_data=None,
        output_data=None,
        resource: str | None = None,
        duration_ms: float | None = None,
        status: str = "success",
        error_message: str | None = None,
    ) -> TraceEvent:
        """
        Record one individual action performed during an agent run.
        """

        event = TraceEvent(
            id=str(uuid.uuid4()),
            run_id=run_id,
            parent_event_id=parent_event_id,
            sequence_number=sequence_number,
            timestamp=datetime.now(timezone.utc),
            action_type=action_type,
            name=name,
            model=model,
            service=service,
            input_data=self._serialize(input_data),
            output_data=self._serialize(output_data),
            resource=resource,
            duration_ms=duration_ms,
            status=status,
            error_message=error_message,
        )

        self.db.add(event)
        self.db.commit()
        self.db.refresh(event)

        return event

    def complete_run(self, run_id: str, status: str = "completed"):
        """
        Mark an agent run as completed.
        """

        run = self.db.get(AgentRun, run_id)

        if not run:
            raise ValueError(f"Run not found: {run_id}")

        run.completed_at = datetime.now(timezone.utc)
        run.status = status

        self.db.commit()
        self.db.refresh(run)

        return run

    def fail_run(self, run_id: str, error_message: str):
        """
        Mark an agent run as failed.
        """

        run = self.db.get(AgentRun, run_id)

        if not run:
            raise ValueError(f"Run not found: {run_id}")

        run.completed_at = datetime.now(timezone.utc)
        run.status = "failed"

        self.db.commit()
        self.db.refresh(run)

        return run

    @staticmethod
    def _serialize(value):
        """
        Convert Python objects into strings suitable for database storage.
        """

        if value is None:
            return None

        if isinstance(value, str):
            return value

        try:
            return json.dumps(value, default=str)
        except (TypeError, ValueError):
            return str(value)


class EventTimer:
    """
    Simple helper for measuring event duration.
    """

    def __init__(self):
        self.start_time = None

    def start(self):
        self.start_time = time.perf_counter()

    def stop(self) -> float:
        if self.start_time is None:
            return 0.0

        elapsed = time.perf_counter() - self.start_time

        return round(elapsed * 1000, 2)