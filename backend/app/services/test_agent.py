from app.database.connection import SessionLocal
from app.services.agent import CustomerSupportAgent


def test_agent():

    db = SessionLocal()

    try:

        agent = CustomerSupportAgent(db)

        result = agent.run(
            "Can you check the status of my recent order "
            "and tell me whether it has shipped?"
        )

        print("\n==============================")
        print("AGENT EXECUTION")
        print("==============================")

        print("Run ID:")
        print(result["run_id"])

        print("\nResponse:")
        print(result["response"])

        print("\nStatus:")
        print(result["status"])

    except Exception as error:

        print("Agent execution failed!")
        print(error)

    finally:
        db.close()


if __name__ == "__main__":
    test_agent()