# OpenRx Canonical Data Schema

The OpenRx data model is designed to be a universal, extensible representation of medicine intelligence. All data ingested into the Core Index must conform to this schema.

## 💊 Core Medicine Entity

The primary entity is the **Medicine** object, identified by a unique, persistent ID (e.g., RX001).

| Field | Type | Description | Example |
| :--- | :--- | :--- | :--- |
| `id` | String | Unique OpenRx identifier. | `RX001` |
| `name` | String | Primary name of the medicine (e.g., generic name). | `Amlodipine Besylate` |
| `category` | String | Therapeutic category (e.g., Cardiovascular, Oncology). | `Cardiovascular` |
| `phase` | String | Current development phase (e.g., Marketed, Phase 3). | `Marketed` |
| `description` | String | Brief summary of the medicine and its use. | |
| `signals` | Array | List of associated intelligence signals (see below). | |

## 📊 Intelligence Signals

Intelligence signals are nested objects that provide specific, time-sensitive data points.

### Approval Signal (`approval`)
| Field | Type | Description |
| :--- | :--- | :--- |
| `agency` | String | Regulatory body (e.g., `FDA`, `EMA`). |
| `date` | Date | Date of the approval decision. |
| `indication` | String | The approved medical use. |

### Pricing Signal (`pricing`)
| Field | Type | Description |
| :--- | :--- | :--- |
| `market` | String | Geographic market or country. |
| `price_type` | String | Type of price (e.g., `WAC`, `ASP`). |
| `value` | Number | The recorded price value. |
| `currency` | String | Currency code (e.g., `USD`). |

The schema is versioned and designed to evolve. Contributors proposing new data signals should first discuss the schema changes in an issue.
