# AURORA: Decentralized Renewable Energy Peer-to-Peer Trading Platform

An enterprise-grade, distributed microservices platform designed for localized microgrids. Prosumers (consumers who produce solar energy) trade surplus clean power with consumers at dynamic double-auction clearing rates without utility intermediaries.

Built with **Spring Boot 3.3**, **Spring Cloud 2023 (Netflix Eureka + API Gateway)**, **Spring Data JPA**, a **Cryptographic SHA-256 Micro-Ledger**, and an **Aurora Blue Glassmorphic React 18** frontend terminal.

---

## Authorized System Credentials (Password: `aaaa1234`)

The platform includes 3 distinct enterprise microgrid roles with initial baseline data seeded directly in the databases:

| Name | Role | Username / Email | Password | Assigned Grid Node | Starting Balance |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Mathew** | **`GRID_OPERATOR`** | `Mathew` or `mathew@aurora.io` | `aaaa1234` | `NODE-SUBSTATION-00` | \$25,000.00 |
| **Sasank** | **`PROSUMER`** | `Sasank` or `sasank@aurora.io` | `aaaa1234` | `NODE-SOLAR-01` | \$1,000.00 |
| **Vijay** | **`CONSUMER`** | `Vijay` or `vijay@aurora.io` | `aaaa1234` | `NODE-DEMAND-02` | \$1,500.00 |

---

## Role-Based Portals

When logging in, each role is automatically routed to their dedicated portal:

1. **Solar Prosumer Portal (`Sasank`):**
   - **Personal Solar Meter:** Real-time generation, consumption, and calculated net green surplus.
   - **Submit Smart Meter Telemetry:** Form to push actual IoT meter readings into the database.
   - **Publish Energy Listing:** Create Sell Surplus limit orders (kWh volume, minimum ask price $/kWh).
   - **My Active Listings & Completed Trades:** Live order book status and trade receipts.
   - **Energy Wallet:** Token credit balance with transaction history.

2. **Consumer Portal (`Vijay`):**
   - **Personal Energy Demand:** Power draw and grid deficit metrics.
   - **Green Energy Marketplace:** Browse available green energy listings posted by neighborhood prosumers.
   - **Submit Energy Purchase Bid:** Submit Buy Demand orders with maximum willingness to pay ($/kWh).
   - **My Cleared Purchases:** Historical energy invoices settled with neighbors.
   - **Energy Wallet:** Automatic clearance debits upon settlement.

3. **Grid Operator Portal (`Mathew`):**
   - **Microgrid Circuit Topology:** System-wide power balance, frequency (50 Hz), and transformer voltage.
   - **Global Order Book & Matching Engine:** Full L2 market depth (all Asks vs Bids) with manual or automated double-auction clearing.
   - **Cryptographic Micro-Ledger Explorer:** Blockchain block inspector with live **"Verify Cryptographic Integrity"** SHA-256 audit engine.
   - **Enrolled Prosumer Nodes:** Registry of all participating prosumers and consumers.

---

## SQL Database Scripts

For direct SQL database management (MySQL, PostgreSQL, or H2):
- **`sql/schema.sql`**: Full DDL schema for all 6 tables (`prosumers`, `telemetry_readings`, `energy_orders`, `trades`, `settlements`, `ledger_blocks`).
- **`sql/data.sql`**: Initial data seeding script containing Mathew, Sasank, Vijay, baseline telemetry readings, initial orders, executed trade, settlement, and the Genesis block.

---

## Microservices Ports

| Service | Port | Database Table |
| :--- | :--- | :--- |
| **`service-registry`** | `8761` | Eureka Registry |
| **`api-gateway`** | `8080` | Spring Cloud Gateway (JWT Verification) |
| **`prosumer-service`** | `8081` | `prosumers` |
| **`telemetry-service`** | `8082` | `telemetry_readings` |
| **`matching-service`** | `8083` | `energy_orders`, `trades` |
| **`settlement-service`** | `8084` | `settlements`, `ledger_blocks` |
| **`frontend`** | `5173` | Aurora React Terminal |

---

## How to Import in Spring Tool Suite 4 (STS)

1. Open **Spring Tool Suite 4 (STS)**.
2. Select **File &rarr; Import... &rarr; Maven &rarr; Existing Maven Projects** &rarr; click **Next**.
3. Browse to `energytrading` directory and click **Finish**.
4. In the STS **Boot Dashboard**, launch services in this sequence:
   1. `service-registry` (Port 8761)
   2. `api-gateway` (Port 8080)
   3. `prosumer-service` (Port 8081)
   4. `telemetry-service` (Port 8082)
   5. `matching-service` (Port 8083)
   6. `settlement-service` (Port 8084)

---

## Accessing the Frontend
Open terminal in `frontend/`:
```bash
npm run dev
```
Navigate to **`http://localhost:5173`** in your browser.
