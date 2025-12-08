# OpenRx API Specification

The OpenRx API is a RESTful interface designed for programmatic access to the Open Index of Medicines. It is built using FastAPI, which automatically generates OpenAPI (Swagger) documentation.

## 🔗 Base URL
The base URL for the API is typically `https://api.openrx.org/v1` in production, but locally it runs on `http://127.0.0.1:8000`.

## 💊 Endpoints

### 1. GET /api/drugs
Retrieves a paginated list of all medicine entries in the index.

| Parameter | Type | Description | Required |
| :--- | :--- | :--- | :--- |
| `limit` | Integer | Maximum number of results to return. | No (Default: 100) |
| `offset` | Integer | Number of results to skip (for pagination). | No (Default: 0) |
| `category` | String | Filter by therapeutic category. | No |

**Response (200 OK):** A JSON array of Medicine objects.

### 2. GET /api/drugs/{id}
Retrieves a single medicine entry by its unique OpenRx ID.

| Parameter | Type | Description | Required |
| :--- | :--- | :--- | :--- |
| `id` | String | The unique OpenRx ID of the medicine. | Yes |

**Response (200 OK):** A single Medicine object.
**Response (404 Not Found):** If the ID does not exist.

## 🔒 Authentication
Currently, the API is open for read-only access. Future versions may introduce API keys for rate limiting and write access for authorized contributors.
