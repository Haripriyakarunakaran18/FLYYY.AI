\# FLYYY.AI — Agent Trace Observatory



A full-stack AI agent tracing and visualization system that records an agent's execution journey and provides a visual interface for inspecting each step.



\## Overview



FLYYY.AI demonstrates how an AI agent can be observed from the initial user request through its internal reasoning/tool workflow and final response.



The application records individual agent events such as:



1\. User Request

2\. LLM Invocation

3\. Knowledge Base Search

4\. LLM Invocation

5\. Orders Database Query

6\. Order Management API

7\. LLM Invocation

8\. Agent Response



Each event can be inspected to view its action type, timestamp, duration, service, resource, input, output, and status.



\## Features



\- Agent execution tracing

\- Individual run history

\- Detailed event inspection

\- Event sequence visualization

\- LLM invocation tracing

\- Knowledge-base tracing

\- PostgreSQL database tracing

\- External API tracing

\- Agent response tracing

\- System architecture visualization

\- React Flow based architecture diagram

\- FastAPI backend

\- PostgreSQL persistence

\- React + Vite frontend

\- Backend connection status indicator



\## Architecture



```text

&#x20;                        ┌─────────────────────────┐

&#x20;                        │ Customer Support Agent  │

&#x20;                        │    Agent Orchestrator   │

&#x20;                        └────────────┬────────────┘

&#x20;                                     │

&#x20;            ┌────────────────────────┼────────────────────────┐

&#x20;            │                        │                        │

&#x20;            ▼                        ▼                        ▼

&#x20;     ┌─────────────┐         ┌───────────────┐        ┌───────────────┐

&#x20;     │ Demo LLM    │         │ Knowledge     │        │ Orders        │

&#x20;     │ Provider    │         │ Base          │        │ Database      │

&#x20;     └─────────────┘         └───────────────┘        └───────┬───────┘

&#x20;                                                              │

&#x20;                                                              ▼

&#x20;                                                      ┌───────────────┐

&#x20;                                                      │ Order         │

&#x20;                                                      │ Management API│

&#x20;                                                      └───────────────┘



&#x20;                                     │

&#x20;                                     ▼

&#x20;                             ┌─────────────────┐

&#x20;                             │ Tracing Service │

&#x20;                             └────────┬────────┘

&#x20;                                      │

&#x20;                                      ▼

&#x20;                             ┌─────────────────┐

&#x20;                             │ Trace Database  │

&#x20;                             │   PostgreSQL    │

&#x20;                             └─────────────────┘



```



\## Agent Execution Flow



For an order-status request, the agent follows this flow:



```text

User Request

&#x20;    │

&#x20;    ▼

LLM Invocation

&#x20;    │

&#x20;    ▼

Knowledge Base Search

&#x20;    │

&#x20;    ▼

LLM Invocation

&#x20;    │

&#x20;    ▼

Orders Database Query

&#x20;    │

&#x20;    ▼

Order Management API

&#x20;    │

&#x20;    ▼

LLM Invocation

&#x20;    │

&#x20;    ▼

Agent Response

```



\### Example Request



```text

Can you check the status of my recent order and tell me whether it has shipped?

```



\### Example Response



```text

Your order ORD-1001 has been shipped.

Your tracking number is TRK123456.

```



\## Tech Stack



\### Backend



\- Python

\- FastAPI

\- SQLAlchemy

\- PostgreSQL

\- Pydantic

\- Uvicorn



\### Frontend



\- React

\- Vite

\- JavaScript

\- React Flow

\- CSS



\### Database



\- PostgreSQL



\### Development Tools



\- Git

\- GitHub

\- VS Code

\- PowerShell



\## Project Structure



```text

FLYYY.AI/

│

├── backend/

│   ├── app/

│   │   ├── api/

│   │   │   ├── agent.py

│   │   │   └── traces.py

│   │   │

│   │   ├── core/

│   │   │   └── config.py

│   │   │

│   │   ├── database/

│   │   │   ├── connection.py

│   │   │   ├── init\_db.py

│   │   │   └── test\_connection.py

│   │   │

│   │   ├── models/

│   │   │   ├── event.py

│   │   │   ├── run.py

│   │   │   ├── trace.py

│   │   │   └── trace\_event.py

│   │   │

│   │   ├── schemas/

│   │   │   ├── event.py

│   │   │   └── trace.py

│   │   │

│   │   ├── services/

│   │   │   ├── agent.py

│   │   │   ├── tracing.py

│   │   │   ├── test\_agent.py

│   │   │   └── test\_tracing.py

│   │   │

│   │   └── main.py

│   │

│   └── requirements.txt

│

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── App.jsx

│   │   ├── App.css

│   │   ├── Architecture.jsx

│   │   ├── api.js

│   │   ├── index.css

│   │   └── main.jsx

│   │

│   ├── package.json

│   └── vite.config.js

│

└── .gitignore

```



\## Running the Application



\### 1. Start PostgreSQL



Make sure PostgreSQL is running and the required database has been created.



\### 2. Start the Backend



From the project root:



```powershell

cd backend

uvicorn app.main:app --reload

```



Backend:



```text

http://127.0.0.1:8000

```



API documentation:



```text

http://127.0.0.1:8000/docs

```



\### 3. Start the Frontend



Open another PowerShell terminal:



```powershell

cd frontend

npm run dev

```



Frontend:



```text

http://localhost:5173

```



If port 5173 is already in use, Vite may start on another port such as:



```text

http://localhost:5174

```



\## API Endpoints



\### Run Agent



```text

POST /api/agent/run

```



Executes the demo customer-support agent and creates a trace.



\### Get Runs



```text

GET /api/runs

```



Returns available agent executions.



\### Get Run Details



```text

GET /api/runs/{run\_id}

```



Returns the complete trace for a specific agent execution.



\## Trace Events



Each execution contains multiple events.



Example:



```text

\#1  User Request

\#2  LLM Invocation

\#3  Knowledge Base Search

\#4  LLM Invocation

\#5  Orders Database Query

\#6  Order Management API

\#7  LLM Invocation

\#8  Agent Response

```



Each event contains information such as:



\- Sequence number

\- Action type

\- Timestamp

\- Duration

\- Model

\- Service

\- Resource

\- Status

\- Input

\- Output



\## System Architecture Visualization



The frontend provides a dedicated system architecture view using React Flow.



The visualization includes:



\- Customer Support Agent

\- Demo LLM Provider

\- Knowledge Base

\- Orders Database

\- Order Management API

\- Tracing Service

\- Trace Database



Users can zoom, pan, and inspect the architecture diagram.



\## Database Persistence



PostgreSQL is used to persist agent execution and trace information.



The system stores:



\- Agent runs

\- Trace events

\- Event metadata

\- Inputs

\- Outputs

\- Execution status

\- Timestamps

\- Service information



\## Example Agent Journey



For the request:



```text

Can you check the status of my recent order and tell me whether it has shipped?

```



The demo agent performs the following sequence:



```text

1\. Receive user request

2\. Invoke LLM

3\. Search shipping policy

4\. Invoke LLM with retrieved knowledge

5\. Query order database

6\. Call order management API

7\. Invoke LLM with order and shipping information

8\. Generate final response

```



The resulting response is:



```text

Your order ORD-1001 has been shipped.

Your tracking number is TRK123456.

```



\## GitHub



Repository:



```text

https://github.com/Haripriyakarunakaran18/FLYYY.AI

```



\## Project Status



The core implementation includes:



\- Backend API

\- Agent execution workflow

\- Trace persistence

\- PostgreSQL integration

\- React frontend

\- Individual trace visualization

\- Event detail inspection

\- System architecture visualization

\- GitHub repository setup

