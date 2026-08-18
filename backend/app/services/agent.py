import time

from sqlalchemy.orm import Session

from app.services.tracing import TracingService


class CustomerSupportAgent:
    """
    Simulated customer-support agent.

    This agent demonstrates a multi-step execution
    that can be captured by the tracing system.
    """

    def __init__(self, db: Session):
        self.db = db
        self.tracer = TracingService(db)

    def run(self, user_request: str):

        # -------------------------------------------------
        # 1. START RUN
        # -------------------------------------------------

        run = self.tracer.start_run(user_request)

        run_id = run.id

        try:

            # -------------------------------------------------
            # 2. USER REQUEST
            # -------------------------------------------------

            sequence = 1

            self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="user_request",
                name="User Request",
                input_data=user_request,
                status="success",
            )

            # -------------------------------------------------
            # 3. FIRST LLM CALL
            # -------------------------------------------------

            sequence += 1

            start = time.perf_counter()

            llm_input = {
                "message": user_request,
                "instruction": "Understand the user's request.",
            }

            llm_output = {
                "intent": "order_status",
                "needs_order_lookup": True,
            }

            duration = round(
                (time.perf_counter() - start) * 1000,
                2,
            )

            llm_event = self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="llm",
                name="LLM Invocation",
                model="demo-llm",
                service="Demo LLM Provider",
                input_data=llm_input,
                output_data=llm_output,
                duration_ms=duration,
                status="success",
            )

            # -------------------------------------------------
            # 4. KNOWLEDGE BASE SEARCH
            # -------------------------------------------------

            sequence += 1

            start = time.perf_counter()

            knowledge_input = {
                "query": "order shipping policy",
            }

            knowledge_output = {
                "documents": [
                    "Orders are shipped after payment confirmation.",
                    "Customers receive tracking information after shipment.",
                ],
            }

            duration = round(
                (time.perf_counter() - start) * 1000,
                2,
            )

            kb_event = self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="knowledge_base",
                name="Knowledge Base Search",
                service="Demo Knowledge Base",
                input_data=knowledge_input,
                output_data=knowledge_output,
                resource="shipping_policy",
                duration_ms=duration,
                status="success",
                parent_event_id=llm_event.id,
            )

            # -------------------------------------------------
            # 5. SECOND LLM CALL
            # -------------------------------------------------

            sequence += 1

            start = time.perf_counter()

            llm_input = {
                "user_request": user_request,
                "knowledge": knowledge_output,
            }

            llm_output = {
                "next_action": "query_orders_database",
                "order_id": "ORD-1001",
            }

            duration = round(
                (time.perf_counter() - start) * 1000,
                2,
            )

            llm_event_2 = self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="llm",
                name="LLM Invocation",
                model="demo-llm",
                service="Demo LLM Provider",
                input_data=llm_input,
                output_data=llm_output,
                duration_ms=duration,
                status="success",
                parent_event_id=kb_event.id,
            )

            # -------------------------------------------------
            # 6. ORDERS DATABASE QUERY
            # -------------------------------------------------

            sequence += 1

            start = time.perf_counter()

            order_input = {
                "order_id": "ORD-1001",
            }

            order_output = {
                "order_id": "ORD-1001",
                "status": "shipped",
                "tracking_number": "TRK123456",
            }

            duration = round(
                (time.perf_counter() - start) * 1000,
                2,
            )

            order_event = self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="database",
                name="Orders Database Query",
                service="PostgreSQL",
                input_data=order_input,
                output_data=order_output,
                resource="orders",
                duration_ms=duration,
                status="success",
                parent_event_id=llm_event_2.id,
            )

            # -------------------------------------------------
            # 7. ORDER MANAGEMENT API
            # -------------------------------------------------

            sequence += 1

            start = time.perf_counter()

            api_input = {
                "order_id": "ORD-1001",
            }

            api_output = {
                "shipment_status": "shipped",
                "carrier": "Demo Express",
                "tracking_number": "TRK123456",
            }

            duration = round(
                (time.perf_counter() - start) * 1000,
                2,
            )

            api_event = self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="external_api",
                name="Order Management API",
                service="Demo Order API",
                input_data=api_input,
                output_data=api_output,
                resource="/orders/ORD-1001/shipping",
                duration_ms=duration,
                status="success",
                parent_event_id=order_event.id,
            )

            # -------------------------------------------------
            # 8. THIRD LLM CALL
            # -------------------------------------------------

            sequence += 1

            start = time.perf_counter()

            llm_input = {
                "order": order_output,
                "shipping": api_output,
            }

            final_llm_output = {
                "response": (
                    "Your order ORD-1001 has been shipped. "
                    "Your tracking number is TRK123456."
                ),
            }

            duration = round(
                (time.perf_counter() - start) * 1000,
                2,
            )

            llm_event_3 = self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="llm",
                name="LLM Invocation",
                model="demo-llm",
                service="Demo LLM Provider",
                input_data=llm_input,
                output_data=final_llm_output,
                duration_ms=duration,
                status="success",
                parent_event_id=api_event.id,
            )

            # -------------------------------------------------
            # 9. FINAL AGENT RESPONSE
            # -------------------------------------------------

            sequence += 1

            final_response = (
                "Your order ORD-1001 has been shipped. "
                "Your tracking number is TRK123456."
            )

            self.tracer.record_event(
                run_id=run_id,
                sequence_number=sequence,
                action_type="agent_response",
                name="Agent Response",
                input_data=final_llm_output,
                output_data=final_response,
                duration_ms=0,
                status="success",
                parent_event_id=llm_event_3.id,
            )

            # -------------------------------------------------
            # 10. COMPLETE RUN
            # -------------------------------------------------

            self.tracer.complete_run(
                run_id,
                status="completed",
            )

            return {
                "run_id": run_id,
                "response": final_response,
                "status": "completed",
            }

        except Exception as error:

            self.tracer.fail_run(
                run_id,
                str(error),
            )

            raise