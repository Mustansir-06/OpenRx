from fastapi import FastAPI, HTTPException
import json
from typing import List, Dict, Any

# Initialize FastAPI app
app = FastAPI(
    title="OpenRx Medicine Index API",
    description="The core API for accessing standardized medicine intelligence.",
    version="0.1.0"
)

# Load mock data
try:
    with open("mock_api.json", "r") as f:
        DRUGS_DATA: List[Dict[str, Any]] = json.load(f)
except FileNotFoundError:
    DRUGS_DATA = []

# Index the data by ID for fast lookup
DRUGS_INDEX = {drug["id"]: drug for drug in DRUGS_DATA}

@app.get("/")
def read_root():
    """Health check endpoint."""
    return {"message": "OpenRx API is running", "status": "ok"}

@app.get("/api/drugs")
def get_drugs():
    """Retrieve a list of all medicine entries."""
    # In a real application, this would involve database queries and pagination
    return DRUGS_DATA

@app.get("/api/drugs/{drug_id}")
def get_drug(drug_id: str):
    """Retrieve a specific medicine entry by ID."""
    drug = DRUGS_INDEX.get(drug_id.upper())
    if drug is None:
        raise HTTPException(status_code=404, detail=f"Drug with ID '{drug_id}' not found")
    return drug

# Example of how to run this file (for local testing):
# if __name__ == "__main__":
#     import uvicorn
#     uvicorn.run(app, host="0.0.0.0", port=8000)
