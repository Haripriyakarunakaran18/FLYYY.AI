from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.services.agent import CustomerSupportAgent


router = APIRouter()


class AgentRequest(BaseModel):
    message: str


@router.post("/run")
def run_agent(
    request: AgentRequest,
    db: Session = Depends(get_db),
):
    """
    Execute the customer-support agent
    and create a complete execution trace.
    """

    agent = CustomerSupportAgent(db)

    result = agent.run(request.message)

    return result