# Quickstart: Backend API

## Prerequisites
- Python 3.12+
- Docker (optional)
- Neon DB Account / DATABASE_URL

## Environment Setup

1. **Create Virtual Environment**
```bash
cd backend
python -m venv venv
source venv/bin/activate # Windows: venv\Scripts\activate
```

2. **Install Dependencies**
```bash
pip install fastapi sqlmodel psycopg2-binary uvicorn python-jose[cryptography] pydantic-settings
```

3. **Configure Environment**
Create `backend/.env`:
```env
DATABASE_URL=postgresql://user:pass@host/db
BETTER_AUTH_SECRET=your_shared_secret
```

## Running the API

```bash
uvicorn main:app --reload --port 8000
```

Access Documentation: [http://localhost:8000/docs](http://localhost:8000/docs)
