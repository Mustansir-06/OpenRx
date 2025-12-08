# OpenRx Data Layer

The `data/` directory is the heart of the OpenRx project, housing the raw and processed data that fuels the medicine index.

## 📁 Structure Overview
The data is organized into subdirectories based on the type of intelligence signal:

| Directory | Signal Type | Description |
| :--- | :--- | :--- |
| `approvals/` | Regulatory Approvals | Data on market authorizations from global agencies. |
| `safety/` | Safety Alerts | Adverse event reports and regulatory safety signals. |
| `supply/` | Supply Chain | Information on drug shortages and supply status. |
| `pricing/` | Pricing Visibility | Cost and pricing data across various markets. |
| `pipeline/` | Clinical Pipeline | Data on drugs in clinical trials and development. |

Each subdirectory contains a `placeholder.txt` file that details the expected schema and content for that specific data signal.

## 💡 Data Ingestion Concepts
Data ingestion into OpenRx follows a three-stage process:

1.  **Source Acquisition:** Data is scraped or downloaded from public sources (e.g., government websites, public trial registries).
2.  **Standardization (ETL):** Raw data is cleaned, transformed, and mapped to the OpenRx canonical data schema (see `docs/data-schema.md`).
3.  **Indexing:** The standardized data is loaded into the core index (e.g., a search engine or database) for fast API access.

We encourage contributors to focus on building robust, maintainable pipelines for new data sources.
