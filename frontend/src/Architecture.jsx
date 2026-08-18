import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

const nodes = [
  {
    id: "agent",
    position: { x: 400, y: 40 },
    data: {
      label: (
        <div className="architecture-node agent-node">
          <div className="architecture-icon">🧠</div>

          <div>
            <strong>Customer Support Agent</strong>
            <span>Agent Orchestrator</span>
          </div>
        </div>
      ),
    },
  },

  {
    id: "llm",
    position: { x: 50, y: 230 },
    data: {
      label: (
        <div className="architecture-node">
          <div className="architecture-icon">🤖</div>

          <div>
            <strong>Demo LLM Provider</strong>
            <span>LLM Service</span>
          </div>
        </div>
      ),
    },
  },

  {
    id: "knowledge",
    position: { x: 400, y: 230 },
    data: {
      label: (
        <div className="architecture-node">
          <div className="architecture-icon">📚</div>

          <div>
            <strong>Knowledge Base</strong>
            <span>Shipping Policy</span>
          </div>
        </div>
      ),
    },
  },

  {
    id: "database",
    position: { x: 750, y: 230 },
    data: {
      label: (
        <div className="architecture-node">
          <div className="architecture-icon">🗄️</div>

          <div>
            <strong>Orders Database</strong>
            <span>PostgreSQL</span>
          </div>
        </div>
      ),
    },
  },

  {
    id: "order-api",
    position: { x: 750, y: 450 },
    data: {
      label: (
        <div className="architecture-node">
          <div className="architecture-icon">🌐</div>

          <div>
            <strong>Order Management API</strong>
            <span>Demo Order API</span>
          </div>
        </div>
      ),
    },
  },

  {
    id: "tracing",
    position: { x: 400, y: 450 },
    data: {
      label: (
        <div className="architecture-node tracing-node">
          <div className="architecture-icon">📊</div>

          <div>
            <strong>Tracing Service</strong>
            <span>Captures agent events</span>
          </div>
        </div>
      ),
    },
  },

  {
    id: "postgres",
    position: { x: 400, y: 670 },
    data: {
      label: (
        <div className="architecture-node database-node">
          <div className="architecture-icon">🐘</div>

          <div>
            <strong>Trace Database</strong>
            <span>PostgreSQL</span>
          </div>
        </div>
      ),
    },
  },
];

const edges = [
  {
    id: "agent-llm",
    source: "agent",
    target: "llm",
    animated: true,
    label: "LLM calls",
  },

  {
    id: "agent-knowledge",
    source: "agent",
    target: "knowledge",
    animated: true,
    label: "Search",
  },

  {
    id: "agent-database",
    source: "agent",
    target: "database",
    animated: true,
    label: "Query",
  },

  {
    id: "database-order-api",
    source: "database",
    target: "order-api",
    animated: true,
    label: "Shipping lookup",
  },

  {
    id: "agent-tracing",
    source: "agent",
    target: "tracing",
    animated: true,
    label: "Trace events",
  },

  {
    id: "tracing-postgres",
    source: "tracing",
    target: "postgres",
    animated: true,
    label: "Persist",
  },
];

function Architecture() {
  return (
    <div className="architecture-page">

      <div className="architecture-header">

        <div>
          <div className="trace-label">
            SYSTEM ARCHITECTURE
          </div>

          <h1>
            Agentic System Visualization
          </h1>

          <p>
            Overview of the components involved in the
            customer-support agent and its tracing system.
          </p>
        </div>

        <div className="architecture-legend">

          <div>
            <span className="legend-dot agent"></span>
            Agent
          </div>

          <div>
            <span className="legend-dot service"></span>
            Service
          </div>

          <div>
            <span className="legend-dot data"></span>
            Data
          </div>

        </div>

      </div>

      <div className="architecture-canvas">

        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{
            padding: 0.2,
          }}
          nodesDraggable={true}
          nodesConnectable={false}
          elementsSelectable={true}
        >

          <Background gap={20} />

          <Controls />

          <MiniMap />

        </ReactFlow>

      </div>

    </div>
  );
}

export default Architecture;