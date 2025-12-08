# Contributor Guide: Deep Dive

This guide expands on the general contribution process outlined in `CONTRIBUTING.md`.

## 🛠️ Setting up your Development Environment

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/OpenRx/OpenRx.git
    cd OpenRx
    ```
2.  **Backend Setup:**
    ```bash
    cd backend
    pip install -r requirements.txt # (assuming a requirements.txt will be added later)
    # For now, use: pip install fastapi uvicorn
    ```
3.  **Frontend Setup:**
    The current frontend uses CDN for simplicity. For local development, you can use a tool like `vite` or `webpack` to set up a proper build environment.

## 🧪 Testing

All code contributions must be accompanied by appropriate tests.

*   **Backend:** Use `pytest` for unit and integration tests. Mock the data access layer to ensure tests are fast and isolated.
*   **Data Ingestion:** Data pipelines should include validation steps to ensure data conforms to the [Data Schema](data-schema.md).

## 📝 Documentation

Documentation is a first-class citizen. All new features, API endpoints, and data schema changes must be documented. Documentation files are located in the `docs/` directory and should be written in Markdown.
