# High-Scale Energy Ingestion Engine

## Overview

This project implements a **high-scale telemetry ingestion and analytics backend** for EV fleets and smart meters. The system ingests **two independent telemetry streams** (Smart Meters and EV Vehicles) arriving every 60 seconds, persists them efficiently, and provides **fast analytical insights** into power efficiency and vehicle performance.

The architecture is designed to handle **~14.4 million telemetry records per day** (10,000 devices × 1,440 minutes) while maintaining correctness, scalability, and predictable query performance.

---

## Problem Statement

Fleet platforms manage a large ecosystem of:

- **10,000+ Smart Meters** (grid side)
- **10,000+ EVs and Chargers** (vehicle side)

Each device emits telemetry every 60 seconds. The backend must:

- ✅ Ingest high-frequency telemetry reliably
- ✅ Separate operational (hot) and historical (cold) data
- ✅ Correlate AC vs DC energy correctly
- ✅ Avoid full table scans during analytics

---

## Domain Context

### Smart Meter (Grid Side)

- Measures **AC (Alternating Current)** energy consumed from the grid
- Represents the energy billed to the fleet owner

```json
{
  "meterId": "MTR-101",
  "kwhConsumedAc": 5.6,
  "voltage": 230,
  "timestamp": "2026-02-01T10:00:00Z"
}
```

### Vehicle / Charger (Vehicle Side)

- Charger converts AC → DC
- Vehicle reports **DC (Direct Current)** energy delivered
- Includes battery health indicators

```json
{
  "vehicleId": "VEH-101",
  "meterId": "MTR-201",
  "soc": 62,
  "kwhDeliveredDc": 4.6,
  "batteryTemp": 34,
  "timestamp": "2026-02-01T10:00:00Z"
}
```

### Power Loss Thesis

In real-world systems: **AC Consumed > DC Delivered**

A drop in efficiency (e.g., below 85%) indicates:

- Conversion loss
- Hardware faults
- Energy leakage

---

## System Architecture

```
Devices (Smart Meters & EVs)
         ↓
Telemetry Ingestion API
         ↓
    PostgreSQL
    ├── Cold Store (Historical Data)
    └── Hot Store (Live State)
         ↓
   Analytics API
```

---

## Polymorphic Ingestion

A **single ingestion endpoint** handles both telemetry streams. Device type is inferred by payload shape:

- `meterId` → Meter telemetry
- `vehicleId` → Vehicle telemetry

**No explicit type field is required.**

### Supported Input

- ✅ Single telemetry object
- ✅ Batch array of telemetry objects
- ✅ Mixed meter and vehicle telemetry in any order

Each telemetry record is:

- Validated independently (Zod)
- Persisted independently
- Allowed to succeed or fail without impacting others

This mirrors real-world IoT ingestion systems and reduces client-side coupling.

---

## Cold Store vs Hot Store

### Cold Store (Historical Data)

**Used for:**

- Analytics
- Audit trails
- Long-term reporting

**Tables:**

- `MeterTelemetryHistory`
- `VehicleTelemetryHistory`

**Write strategy:** `INSERT` only  
Optimized for write-heavy ingestion.

### Hot Store (Operational / Live Data)

**Used for:**

- Dashboards
- Current battery SoC
- Last known meter voltage

**Tables:**

- `MeterLiveState`
- `VehicleLiveState`

**Write strategy:** `UPSERT`  
Ensures constant-time reads without scanning historical tables.

---

## Database Design (PostgreSQL)

**Key design principles:**

- ✅ Separation of hot and cold data
- ✅ Composite indexes on `(deviceId, timestamp)`
- ✅ Time-series friendly schema

This ensures:

- High ingestion throughput
- Index-backed analytics
- No full table scans even with billions of rows

### Schema Overview

```sql
-- Cold Store (Historical)
MeterTelemetryHistory (meterId, kwhConsumedAc, voltage, timestamp)
VehicleTelemetryHistory (vehicleId, meterId, soc, kwhDeliveredDc, batteryTemp, timestamp)

-- Hot Store (Live State)
MeterLiveState (meterId, lastKwhConsumedAc, lastVoltage, lastUpdated)
VehicleLiveState (vehicleId, currentSoc, lastKwhDeliveredDc, lastBatteryTemp, lastUpdated)

-- Indexes
CREATE INDEX idx_meter_history ON MeterTelemetryHistory(meterId, timestamp DESC);
CREATE INDEX idx_vehicle_history ON VehicleTelemetryHistory(vehicleId, timestamp DESC);
```

---

## Analytics Endpoint

**Endpoint:**

```
GET /v1/analytics/performance/:vehicleId
```

### Analytics Window

Last **24 hours** (time-bounded)

### Metrics Returned

- Total AC energy consumed
- Total DC energy delivered
- Efficiency ratio (DC / AC)
- Average battery temperature

### Data Correlation

Vehicle telemetry includes `meterId`, enabling correct attribution of AC energy to each vehicle and ensuring different vehicles produce different analytics results.

---

## API Examples

### 1. Analytics Endpoint

**Get vehicle performance metrics:**

```bash
curl -X GET "http://localhost:5000/v1/analytics/performance/VEH-101" \
  -H "Accept: application/json"
```

**Example response:**

```json
{
  "vehicleId": "VEH-101",
  "window": "last_24_hours",
  "totalAc": 121.4,
  "totalDc": 103.2,
  "efficiency": 0.85,
  "avgBatteryTemp": 34.8
}
```

**Another example with different vehicle:**

```bash
curl --location 'http://localhost:5000/v1/analytics/performance/VEH-09' \
  --header 'Accept: application/json'
```

**Response:**

```json
{
  "vehicleId": "VEH-09",
  "window": "last_24_hours",
  "totalAc": 90.34,
  "totalDc": 0,
  "efficiency": 0,
  "avgBatteryTemp": null
}
```

### 2. Telemetry Ingestion Endpoint

**Ingest mixed telemetry data (meters and vehicles):**

```bash
curl --location 'http://localhost:5000/v1/telemetry/' \
  --header 'Content-Type: application/json' \
  --data '[
    {
      "meterId": "MTR-201",
      "kwhConsumedAc": 5.6,
      "voltage": 228,
      "timestamp": "2026-02-01T10:00:00Z"
    },
    {
      "vehicleId": "VEH-101",
      "soc": 62,
      "kwhDeliveredDc": 4.6,
      "batteryTemp": 34,
      "timestamp": "2026-02-01T10:00:00Z"
    }
  ]'
```

---

## 🚀 Performance Characteristics

- ✅ Time-bounded (24h) index-backed queries
- ✅ Database-level aggregation (SUM, AVG)
- ✅ Constant response size
- ✅ Designed to scale to ~14.4 million records/day
- ✅ **No full table scans on historical data**

---

## 🐳 Running the Project

### Prerequisites

- Docker
- Docker Compose

### Setup Steps

#### Option 1: Using Docker Compose (Recommended)

```bash
docker-compose up --build
```

This will:

1. Start PostgreSQL
2. Apply Prisma migrations
3. Start the API on port 5000

#### Option 2: Using Docker Build

```bash
# From the project root (where the Dockerfile exists)
docker build -t vehicle-telemetry-app .

# Run the Container
docker run -p 5000:5000 vehicle-telemetry-app
```

#### Verify Installation

Open your browser or terminal:

```
http://localhost:5000
```

---

## 🧾 Environment Variables

```env
PORT=5000
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/app_db
```

---

## 🛠️ Tech Stack

| Component        | Technology              |
| ---------------- | ----------------------- |
| Runtime          | Node.js                 |
| Language         | TypeScript              |
| Database         | PostgreSQL              |
| ORM              | Prisma                  |
| Validation       | Zod                     |
| Containerization | Docker & Docker Compose |

---

## 📈 Scalability Notes

This architecture supports:

- ✅ High-frequency telemetry ingestion
- ✅ Predictable analytics performance
- ✅ Horizontal scaling of ingestion services

### Possible Future Enhancements

- Table partitioning for historical data
- Message queues (Kafka / RabbitMQ) for burst handling
- Read replicas for analytics workloads
- Time-series database migration (TimescaleDB)

---

## 🏛️ Architectural Decisions

### 1. Why Polymorphic Ingestion?

- **Real-world IoT systems** receive mixed telemetry streams
- Reduces client-side complexity
- Enables independent failure handling per record

### 2. Why Hot/Cold Separation?

- **Hot Store:** Optimized for dashboard queries (O(1) lookups)
- **Cold Store:** Optimized for analytical queries (time-bounded scans)
- Prevents historical data from degrading operational performance

### 3. Why INSERT vs UPSERT?

- **Historical Data (INSERT):** Preserves audit trail, optimized for append-only workloads
- **Live State (UPSERT):** Ensures dashboards don't scan millions of rows

### 4. How Does the System Handle 14.4M Records/Day?

- **Batch Processing:** Ingestion endpoint accepts arrays
- **Index Strategy:** Composite indexes on `(deviceId, timestamp)`
- **Time-Bounded Queries:** Analytics limited to 24-hour windows
- **Database Aggregation:** `SUM()` and `AVG()` pushed to PostgreSQL

---

## 🟢 Final Note

This project emphasizes **correct domain modeling**, **scalability**, and **real-world backend design**. It is production-oriented, extensible, and interview-ready.

The system successfully demonstrates:

- Handling of heterogeneous telemetry streams
- Separation of concerns (hot vs cold data)
- Efficient query patterns for analytics
- Production-grade architecture decisions

---
