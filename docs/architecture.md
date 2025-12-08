# OpenRx System Architecture

The OpenRx platform is designed with a modular, decoupled architecture to ensure scalability, maintainability, and ease of contribution.

## 🏗️ Three-Tier Structure

The system is logically divided into three main tiers:

1.  **Data Ingestion Layer:** Responsible for acquiring, cleaning, and standardizing raw data from external sources. This layer is composed of a series of independent data pipelines (scrapers, ETL jobs).
2.  **Core Index Layer:** The central repository where all standardized medicine intelligence is stored. This layer provides fast, reliable access to the data. It typically involves a search engine (e.g., Elasticsearch) or a robust NoSQL/SQL database.
3.  **API & Presentation Layer:** The public-facing interface, built on **FastAPI**, which serves the standardized data to consumers (like the frontend application) via RESTful endpoints.

## 🌐 Component Diagram (Conceptual)

| Component | Technology (Example) | Role |
| :--- | :--- | :--- |
| **Data Sources** | Regulatory Websites, Clinical Registries | Raw input for the system. |
| **Ingestion Pipelines** | Python Scripts, Apache Airflow | Transform raw data into the canonical schema. |
| **Core Index** | PostgreSQL / Elasticsearch | Stores and indexes the standardized data. |
| **Backend API** | Python / FastAPI | Provides the RESTful interface to the Core Index. |
| **Frontend** | React / CDN | Consumes the API and presents data to the user. |

This modularity allows contributors to focus on a single component (e.g., building a new data pipeline or improving the frontend UI) without needing to understand the entire system's complexity.
