from jose import jwt
from datetime import datetime, timedelta, timezone
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Use the actual BETTER_AUTH_SECRET from .env
SECRET_KEY = os.getenv("BETTER_AUTH_SECRET", "iSZSRozz8nrF/CGNKvq/33xsHpJo87UamzebJtmhMrM=")
ALGORITHM = "RS256"

def create_test_token(user_id: str):
    """Generate a test JWT token that matches Better Auth format"""
    expire = datetime.now(timezone.utc) + timedelta(minutes=60)
    # Better Auth uses 'sub' for user ID
    to_encode = {
        "sub": user_id,
        "exp": expire,
        "iat": datetime.now(timezone.utc)
    }
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

if __name__ == "__main__":
    token = create_test_token("test-user-123")
    print("\n=== Test JWT Token ===")
    print(token)
    print("\n=== Test with curl ===")
    print(f'curl -H "Authorization: Bearer {token}" http://localhost:8000/api/v1/tasks/')
    print("\n")
