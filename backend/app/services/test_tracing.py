from app.database.connection import SessionLocal
from app.services.tracing import TracingService


def test_tracing():

    db = SessionLocal()

    try:
        tracer = TracingService(db)

        # 1. Start a run
        run = tracer.start_run(
            "Where is my recent order?"
        )

        print("Run created:")
        print(run.id)

        # 2. Create first event
        event1 = tracer.record_event(
            run_id=run.id,
            sequence_number=1,
            action_type="user_request",
            name="User Request",
            input_data="Where is my recent order?",
        )

        print("\nEvent 1 created:")
        print(event1.id)

        # 3. Create LLM event
        event2 = tracer.record_event(
            run_id=run.id,
            sequence_number=2,
            action_type="llm",
            name="LLM Invocation",
            model="demo-model",
            service="Demo LLM",
            input_data="Analyze the user's order request",
            output_data="Need to check order status",
            duration_ms=125.4,
        )

        print("\nEvent 2 created:")
        print(event2.id)

        # 4. Create tool event
        event3 = tracer.record_event(
            run_id=run.id,
            sequence_number=3,
            action_type="database",
            name="Orders Database Query",
            service="PostgreSQL",
            input_data="SELECT order status",
            output_data={"status": "shipped"},
            resource="orders",
            parent_event_id=event2.id,
            duration_ms=12.8,
        )

        print("\nEvent 3 created:")
        print(event3.id)

        # 5. Complete run
        completed_run = tracer.complete_run(run.id)

        print("\nRun completed:")
        print(completed_run.status)

    except Exception as error:

        print("Tracing test failed!")
        print(error)

    finally:
        db.close()


if __name__ == "__main__":
    test_tracing()