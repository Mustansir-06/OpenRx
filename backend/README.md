# OpenRx Backend Service

The OpenRx backend is a lightweight, high-performance API built with **Python** and **FastAPI**. It serves as the primary data access layer for the OpenRx platform, providing standardized endpoints for medicine intelligence.

## 🚀 Setup and Run

### Prerequisites
- Python 3.8+
- `pip`

### Installation
1.  Navigate to the `backend/` directory.
2.  Install dependencies:
    ```bash
    pip install fastapi uvicorn
    ```

### Running the Server
The application can be run using `uvicorn`:
```bash
uvicorn app:app --reload
```
The API will be available at `http://127.0.0.1:8000`.

## 💡 API Endpoints
- `GET /`: Health check / root endpoint.
- `GET /api/drugs`: Retrieve a list of all medicine entries.
- `GET /api/drugs/{id}`: Retrieve a specific medicine entry by its ID.

For a full specification, see the [API Specification](docs/api-spec.md).
