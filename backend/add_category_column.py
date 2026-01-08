import asyncio
import os
from sqlalchemy.ext.asyncio import create_async_engine
from sqlalchemy.pool import NullPool
from sqlalchemy import text
from dotenv import load_dotenv

# Load environment variables
load_dotenv("E:/hack-2-web/backend/.env")

# Get database URL from environment
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+asyncpg://user:pass@localhost/dbname")

# Handle URL conversion for asyncpg compatibility
database_url = DATABASE_URL
if database_url.startswith("postgresql://") and not database_url.startswith("postgresql+asyncpg://"):
    database_url = database_url.replace("postgresql://", "postgresql+asyncpg://", 1)

# Strip query parameters for asyncpg compatibility
if "?" in database_url:
    base_url = database_url.split("?")[0]
    database_url = base_url

# Create engine
engine = create_async_engine(
    database_url,
    echo=True,
    future=True,
    poolclass=NullPool,
    connect_args={
        "server_settings": {
            "application_name": "hack-2-web-migration",
        }
    }
)

async def add_category_column():
    """Add category column to task table if it doesn't exist"""
    async with engine.begin() as conn:
        # Check if column exists
        check_query = text("""
        SELECT column_name
        FROM information_schema.columns
        WHERE table_name='task' AND column_name='category';
        """)
        result = await conn.execute(check_query)
        exists = result.fetchone()

        if not exists:
            # Add the category column
            alter_query = text("""
            ALTER TABLE task ADD COLUMN category VARCHAR;
            """)
            await conn.execute(alter_query)
            print("SUCCESS: Added category column to task table")
        else:
            print("INFO: Column category already exists in task table")

    await engine.dispose()
    print("Migration completed successfully")

if __name__ == "__main__":
    asyncio.run(add_category_column())
