from sqlalchemy import text

from app.database.connection import engine


def test_connection():
    try:
        with engine.connect() as connection:
            result = connection.execute(text("SELECT 1"))
            print("PostgreSQL connection successful!")
            print("Result:", result.scalar())

    except Exception as error:
        print("PostgreSQL connection failed!")
        print("Error:", error)


if __name__ == "__main__":
    test_connection()