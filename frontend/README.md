# OpenRx Frontend Application

This is a minimal, proof-of-concept frontend application for OpenRx, built with **React** and served via CDN for simplicity. It demonstrates how to consume the OpenRx API and render the medicine data.

## 🚀 Setup and Run

### Prerequisites
- A simple local web server (e.g., Python's `http.server`, Node's `serve`, or a browser extension).
- The OpenRx backend must be running on `http://localhost:8000` (or the port you configure).

## 🚀 Running Locally (Node Development Server)

For typical development using Node.js tools:

1.  Install the required dependencies:
    ```bash
    npm install
    ```
2.  Start the development server:
    ```bash
    npm start
    ```

### Running the Frontend
1.  Ensure the backend is running (see `backend/README.md`).
2.  Navigate to the `frontend/` directory.
3.  Start a simple HTTP server. For example, using Python:
    ```bash
    python3 -m http.server 3000
    ```
4.  Open your browser to `http://localhost:3000/index.html`.

The application will fetch data from `/api/drugs` and display a list of drug cards.
