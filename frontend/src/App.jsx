import { useEffect, useState } from "react";
import { getRun, getRuns, runAgent } from "./api";
import Architecture from "./Architecture";
import "./App.css";


const eventIcons = {
  user_request: "👤",
  llm: "🤖",
  knowledge_base: "📚",
  database: "🗄️",
  external_api: "🌐",
  agent_response: "💬",
};


function App() {
  // ---------------------------------------------------------
  // STATE
  // ---------------------------------------------------------

  const [view, setView] = useState("trace");

  const [runs, setRuns] = useState([]);
  const [selectedRun, setSelectedRun] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [message, setMessage] = useState(
    "Can you check the status of my recent order and tell me whether it has shipped?"
  );

  const [loading, setLoading] = useState(false);
  const [loadingRun, setLoadingRun] = useState(false);
  const [error, setError] = useState("");


  // ---------------------------------------------------------
  // LOAD RUNS WHEN APP STARTS
  // ---------------------------------------------------------

  useEffect(() => {
    loadRuns();
  }, []);


  // ---------------------------------------------------------
  // GET ALL RUNS
  // ---------------------------------------------------------

  const loadRuns = async () => {
    try {
      setError("");

      const data = await getRuns();

      setRuns(data);

      if (data.length > 0) {
        await selectRun(data[0].run_id);
      }

    } catch (err) {
      console.error(err);

      setError(
        "Unable to connect to the FastAPI backend. Make sure Uvicorn is running on port 8000."
      );
    }
  };


  // ---------------------------------------------------------
  // GET ONE RUN
  // ---------------------------------------------------------

  const selectRun = async (runId) => {
    try {
      setLoadingRun(true);
      setSelectedEvent(null);

      const data = await getRun(runId);

      setSelectedRun(data);

    } catch (err) {
      console.error(err);

      setError("Unable to load this trace.");

    } finally {
      setLoadingRun(false);
    }
  };


  // ---------------------------------------------------------
  // RUN AGENT
  // ---------------------------------------------------------

  const handleRunAgent = async () => {

    if (!message.trim()) {
      return;
    }

    try {

      setLoading(true);
      setError("");

      const result = await runAgent(message);

      const data = await getRuns();

      setRuns(data);

      await selectRun(result.run_id);

    } catch (err) {

      console.error(err);

      setError(
        "Agent execution failed. Check that the FastAPI backend is running."
      );

    } finally {

      setLoading(false);

    }
  };


  // ---------------------------------------------------------
  // FORMAT TIME
  // ---------------------------------------------------------

  const formatTime = (timestamp) => {

    if (!timestamp) {
      return "-";
    }

    return new Date(timestamp).toLocaleTimeString();
  };


  // ---------------------------------------------------------
  // FORMAT DURATION
  // ---------------------------------------------------------

  const formatDuration = (duration) => {

    if (duration === null || duration === undefined) {
      return "-";
    }

    return `${duration} ms`;
  };


  // ---------------------------------------------------------
  // FORMAT JSON DATA
  // ---------------------------------------------------------

  const formatData = (data) => {

    if (!data) {
      return "No data";
    }

    try {

      const parsed = JSON.parse(data);

      return JSON.stringify(parsed, null, 2);

    } catch {

      return String(data);

    }
  };


  // ---------------------------------------------------------
  // UI
  // ---------------------------------------------------------

  return (
    <div className="app">


      {/* =====================================================
          HEADER
          ===================================================== */}

      <header className="topbar">


        {/* BRAND */}

        <div>
          <div className="brand">
            FLYYY.AI
          </div>

          <div className="subtitle">
            Agent Trace Observatory
          </div>
        </div>


        {/* NAVIGATION */}

        <nav className="view-navigation">

          <button
            className={
              view === "trace"
                ? "nav-button active"
                : "nav-button"
            }
            onClick={() => setView("trace")}
          >
            Individual Trace
          </button>


          <button
            className={
              view === "architecture"
                ? "nav-button active"
                : "nav-button"
            }
            onClick={() => setView("architecture")}
          >
            System Architecture
          </button>

        </nav>


        {/* BACKEND STATUS */}

        <div className="backend-status">

          <span className="status-dot"></span>

          Backend Connected

        </div>

      </header>


      {/* =====================================================
          ERROR MESSAGE
          ===================================================== */}

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}


      {/* =====================================================
          INDIVIDUAL TRACE VIEW
          ===================================================== */}

      {view === "trace" && (
        <>


          {/* -------------------------------------------------
              AGENT INPUT
              ------------------------------------------------- */}

          <section className="agent-panel">

            <div className="panel-title">
              Run Agent
            </div>


            <div className="agent-input-row">

              <input
                value={message}
                onChange={(event) =>
                  setMessage(event.target.value)
                }
                placeholder="Enter a request for the agent..."
              />


              <button
                onClick={handleRunAgent}
                disabled={loading}
              >
                {loading
                  ? "Running..."
                  : "Run Agent"}
              </button>

            </div>

          </section>


          {/* -------------------------------------------------
              MAIN TRACE LAYOUT
              ------------------------------------------------- */}

          <main className="main-layout">


            {/* =================================================
                LEFT — RUN LIST
                ================================================= */}

            <aside className="runs-panel">


              <div className="section-heading">

                <div>

                  <h2>
                    Agent Runs
                  </h2>

                  <span>
                    {runs.length} executions
                  </span>

                </div>


                <button
                  className="refresh-button"
                  onClick={loadRuns}
                >
                  ↻
                </button>

              </div>


              <div className="run-list">

                {runs.map((run) => (

                  <button
                    key={run.run_id}
                    className={
                      selectedRun?.run?.run_id === run.run_id
                        ? "run-card active"
                        : "run-card"
                    }
                    onClick={() =>
                      selectRun(run.run_id)
                    }
                  >


                    <div className="run-card-top">

                      <span className="run-status">
                        {run.status}
                      </span>

                      <span>
                        {formatTime(
                          run.started_at
                        )}
                      </span>

                    </div>


                    <div className="run-id">

                      {run.run_id.slice(0, 8)}
                      ...

                    </div>


                    <div className="run-request">

                      {run.user_request}

                    </div>

                  </button>

                ))}

              </div>

            </aside>


            {/* =================================================
                RIGHT — TRACE AREA
                ================================================= */}

            <section className="trace-panel">


              {/* NO RUN SELECTED */}

              {!selectedRun && !loadingRun && (

                <div className="empty-state">

                  <div className="empty-icon">
                    ◇
                  </div>

                  <h2>
                    Select an agent run
                  </h2>

                  <p>
                    Choose a run from the left panel
                    to inspect its execution lineage.
                  </p>

                </div>

              )}


              {/* LOADING */}

              {loadingRun && (

                <div className="empty-state">

                  <div className="spinner"></div>

                  <h2>
                    Loading trace...
                  </h2>

                </div>

              )}


              {/* SELECTED RUN */}

              {selectedRun && !loadingRun && (

                <>


                  {/* -----------------------------------------
                      TRACE HEADER
                      ----------------------------------------- */}

                  <div className="trace-header">


                    <div>

                      <div className="trace-label">
                        INDIVIDUAL TRACE
                      </div>


                      <h1>
                        Agent Execution
                      </h1>


                      <p>
                        {selectedRun.run.user_request}
                      </p>

                    </div>


                    {/* RUN SUMMARY */}

                    <div className="run-summary">


                      <div className="summary-item">

                        <span>
                          STATUS
                        </span>

                        <strong className="success">
                          {selectedRun.run.status}
                        </strong>

                      </div>


                      <div className="summary-item">

                        <span>
                          EVENTS
                        </span>

                        <strong>
                          {selectedRun.events.length}
                        </strong>

                      </div>


                      <div className="summary-item">

                        <span>
                          RUN ID
                        </span>

                        <strong>
                          {selectedRun.run.run_id.slice(0, 8)}
                          ...
                        </strong>

                      </div>

                    </div>

                  </div>


                  {/* -----------------------------------------
                      TRACE TIMELINE
                      ----------------------------------------- */}

                  <div className="timeline">


                    {selectedRun.events.map(
                      (event, index) => (

                        <div
                          className="timeline-item"
                          key={event.event_id}
                        >


                          {/* TIMELINE NUMBER */}

                          <div className="timeline-line">

                            <div className="timeline-number">
                              {event.sequence_number}
                            </div>


                            {index !==
                              selectedRun.events.length - 1 && (
                                <div className="connector"></div>
                              )}

                          </div>


                          {/* EVENT */}

                          <button
                            className={
                              selectedEvent?.event_id ===
                              event.event_id
                                ? "event-card selected"
                                : "event-card"
                            }
                            onClick={() =>
                              setSelectedEvent(event)
                            }
                          >


                            <div className="event-icon">

                              {eventIcons[
                                event.action_type
                              ] || "⚙️"}

                            </div>


                            <div className="event-content">


                              <div className="event-top">


                                <div>

                                  <div className="event-name">
                                    {event.name}
                                  </div>


                                  <div className="event-type">
                                    {event.action_type}
                                  </div>

                                </div>


                                <div className="event-time">
                                  {formatTime(
                                    event.timestamp
                                  )}
                                </div>

                              </div>


                              {/* EVENT META */}

                              <div className="event-meta">


                                {event.model && (
                                  <span>
                                    Model: {event.model}
                                  </span>
                                )}


                                {event.service && (
                                  <span>
                                    Service: {event.service}
                                  </span>
                                )}


                                {event.duration_ms !== null && (
                                  <span>
                                    {formatDuration(
                                      event.duration_ms
                                    )}
                                  </span>
                                )}


                                <span className="success-badge">
                                  {event.status}
                                </span>

                              </div>

                            </div>

                          </button>

                        </div>

                      )
                    )}

                  </div>


                  {/* -----------------------------------------
                      EVENT DETAILS
                      ----------------------------------------- */}

                  {selectedEvent && (

                    <div className="details-panel">


                      <div className="details-header">


                        <div>

                          <span className="trace-label">
                            EVENT DETAILS
                          </span>


                          <h2>
                            {selectedEvent.name}
                          </h2>

                        </div>


                        <button
                          className="close-button"
                          onClick={() =>
                            setSelectedEvent(null)
                          }
                        >
                          ×
                        </button>

                      </div>


                      {/* EVENT METADATA */}

                      <div className="details-grid">


                        <div className="detail-field">

                          <span>
                            Sequence
                          </span>

                          <strong>
                            #
                            {
                              selectedEvent.sequence_number
                            }
                          </strong>

                        </div>


                        <div className="detail-field">

                          <span>
                            Action Type
                          </span>

                          <strong>
                            {
                              selectedEvent.action_type
                            }
                          </strong>

                        </div>


                        <div className="detail-field">

                          <span>
                            Timestamp
                          </span>

                          <strong>
                            {formatTime(
                              selectedEvent.timestamp
                            )}
                          </strong>

                        </div>


                        <div className="detail-field">

                          <span>
                            Duration
                          </span>

                          <strong>
                            {formatDuration(
                              selectedEvent.duration_ms
                            )}
                          </strong>

                        </div>


                        <div className="detail-field">

                          <span>
                            Model
                          </span>

                          <strong>
                            {selectedEvent.model || "-"}
                          </strong>

                        </div>


                        <div className="detail-field">

                          <span>
                            Service
                          </span>

                          <strong>
                            {selectedEvent.service || "-"}
                          </strong>

                        </div>


                        <div className="detail-field">

                          <span>
                            Resource
                          </span>

                          <strong>
                            {selectedEvent.resource || "-"}
                          </strong>

                        </div>


                        <div className="detail-field">

                          <span>
                            Status
                          </span>

                          <strong className="success">
                            {selectedEvent.status}
                          </strong>

                        </div>

                      </div>


                      {/* INPUT / OUTPUT */}

                      <div className="data-section">


                        <div className="data-block">

                          <div className="data-title">
                            INPUT
                          </div>


                          <pre>
                            {formatData(
                              selectedEvent.input_data
                            )}
                          </pre>

                        </div>


                        <div className="data-block">

                          <div className="data-title">
                            OUTPUT
                          </div>


                          <pre>
                            {formatData(
                              selectedEvent.output_data
                            )}
                          </pre>

                        </div>

                      </div>

                    </div>

                  )}

                </>

              )}

            </section>

          </main>

        </>

      )}


      {/* =====================================================
          SYSTEM ARCHITECTURE VIEW
          ===================================================== */}

      {view === "architecture" && (
        <Architecture />
      )}

    </div>
  );
}


export default App;