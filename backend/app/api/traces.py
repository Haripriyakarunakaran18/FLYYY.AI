from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models import AgentRun, TraceEvent


router = APIRouter()


@router.get("/runs")
def get_runs(
    db: Session = Depends(get_db),
):
    """
    Return all agent runs.
    """

    runs = (
        db.query(AgentRun)
        .order_by(AgentRun.started_at.desc())
        .all()
    )

    return [
        {
            "run_id": run.id,
            "user_request": run.user_request,
            "started_at": run.started_at,
            "completed_at": run.completed_at,
            "status": run.status,
        }
        for run in runs
    ]


@router.get("/runs/{run_id}")
def get_run(
    run_id: str,
    db: Session = Depends(get_db),
):
    """
    Return one run with all trace events.
    """

    run = (
        db.query(AgentRun)
        .filter(AgentRun.id == run_id)
        .first()
    )

    if not run:
        raise HTTPException(
            status_code=404,
            detail="Run not found",
        )

    events = (
        db.query(TraceEvent)
        .filter(TraceEvent.run_id == run_id)
        .order_by(TraceEvent.sequence_number.asc())
        .all()
    )

    return {
        "run": {
            "run_id": run.id,
            "user_request": run.user_request,
            "started_at": run.started_at,
            "completed_at": run.completed_at,
            "status": run.status,
        },
        "events": [
            {
                "event_id": event.id,
                "sequence_number": event.sequence_number,
                "parent_event_id": event.parent_event_id,
                "timestamp": event.timestamp,
                "action_type": event.action_type,
                "name": event.name,
                "model": event.model,
                "service": event.service,
                "input_data": event.input_data,
                "output_data": event.output_data,
                "resource": event.resource,
                "duration_ms": event.duration_ms,
                "status": event.status,
                "error_message": event.error_message,
            }
            for event in events
        ],
    }