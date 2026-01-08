import asyncio
import os
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy import text
from dotenv import load_dotenv

# Load .env from backend folder
load_dotenv("E:/hack-2-web/backend/.env")

DATABASE_URL = os.getenv("DATABASE_URL")

async def check_connectivity():
    print("Initializing Neon DB Connectivity Check...")

    if not DATABASE_URL:
        print("Error: DATABASE_URL not found in .env file.")
        return

    print(f"Attempting to connect to: {DATABASE_URL.split('@')[-1]}") # Print host only for safety

    # Neon requires 'postgresql+asyncpg://' for async SQLAlchemy
    if DATABASE_URL.startswith("postgresql://"):
        url = DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://", 1)
    else:
        url = DATABASE_URL

    # asyncpg doesn't support sslmode/channel_binding in the URL query string the same way
    if "?" in url:
        url = url.split("?")[0]

    try:
        # Create an async engine
        engine = create_async_engine(url, echo=False)

        async with engine.connect() as conn:
            # Execute a simple query to verify connection
            result = await conn.execute(text("SELECT NOW();"))
            row = result.fetchone()
            print(f"Success! Connected to Neon DB.")
            print(f"Server Time: {row[0]}")

        await engine.dispose()
    except Exception as e:
        print(f"Connection Failed: {e}")

if __name__ == "__main__":
    asyncio.run(check_connectivity())
