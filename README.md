# 🛡️ TerraGuard AI - Automated Land Dispute Monitoring System

> **AI-Driven Regional Newspaper OCR Extraction, Client Portfolio Watchlists & Land Title Risk Intelligence Platform.**

![TerraGuard AI Dashboard Preview](./dashboard_preview.png)

---

## 🌟 Executive Summary

In the real estate and infrastructure sector, public legal caution notices, title clearance advertisements, court injunctions, and SARFAESI bank attachment notices are published daily across dozens of regional and national newspapers. 

Unnoticed public caution notices lead to court injunctions, frozen developer loans, and legal title disputes after crores have been invested. **TerraGuard AI** automates the entire land dispute monitoring workflow—from regional newsprint acquisition and multi-lingual OCR extraction to AI entity parsing, client watchlist matching, and automated legal objection dispatch.

---

## 🔥 Key Features

### 🔍 1. Regional Newspaper OCR Visualizer & Inspection Console
* **Interactive Bounding Box Overlay**: Inspect physical OCR text blocks detected across newspaper legal columns.
* **Spatial Entity Categories**:
  * 🔴 **Title Notice**: Public Legal Caution Headings
  * 🟡 **Survey / Khasra No**: Plot identifiers (*e.g., Survey No. 402/1B, Khasra 882/3*)
  * 🔵 **Claimants & Advocates**: Disputing parties, law firms & contact details
  * 🟢 **Deadline Expiry**: Objection filing window countdown timer
* **Custom Scan Image Upload**: Upload any regional clipping scan (JPG/PNG) for instant laser parsing and text extraction.

### 📊 2. Executive Command Center & GIS Regional Hotspots
* **Land Capital at Risk Metric**: Real-time monetary valuation ticker (*₹685.4 Cr across monitored client projects*).
* **GIS Regional Heatmap Radar**: Interactive district-level dispute density visualization (Pune Baner, Noida Expressway, Whitefield Bengaluru).
* **Dispute Analytics**: Visual category distribution (*Title Invalidation, Bank Attachment, Inheritance Partition, Court Injunctions*).

### 📰 3. Subscription & Newspaper Acquisition Pipeline
* **Publication Registry**: Tracker for 50+ regional and national daily subscriptions (*Maharashtra Times*, *Times of India NCR*, *Dainik Jagran*, *Deccan Herald*, *Sandesh*).
* **Dual Ingestion**: Physical flatbed scanner newsprint intake + automated e-paper scrapers.
* **Daily Throughput Tracking**: Scanned page counters, scraper health ratings, and monthly subscription cost management.

### 🏢 4. Client Land Bank Watchlists & Matching Engine
* **Developer Portfolio Management**: Pre-configured for real estate developers, land arbitrage funds, legal counsel, and private wealth clients.
* **Land Parcel Registration**: Register survey numbers, khasras, village/district names, acreage, and estimated land value.
* **Multi-Channel Alert Dispatch**: Automated real-time notifications via **WhatsApp**, **Email**, **SMS**, and **Webhooks**.

### 📄 5. AI Auto-Generated Legal Objection Drafts
* **Legal Dossier Inspector**: Side-by-side comparison of original newspaper clipping vs extracted raw OCR text.
* **One-Click Legal Reply**: Auto-drafts formal written objection reply letters addressed to the claimant's advocate with exact survey grounds.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Newspaper Acquisition Engine] -->|Physical Scans & e-Papers| B[Image Preprocessing & OCR Canvas]
    B -->|Bounding Box Extraction| C[AI Structuring & NLP Parser]
    C -->|Survey & Location Data| D[Client Watchlist Matching Engine]
    D -->|Match Identified| E[GIS Heatmap & Risk Scoring]
    E -->|Alert Triggered| F[Multi-Channel Dispatch & Legal Reply]
```

---

## 🛠️ Tech Stack

* **Frontend**: React 18 + Vite + TypeScript
* **Styling**: Tailwind CSS + Sleek Dark Glassmorphism Aesthetics
* **Visualizations**: HTML5 Canvas (OCR Overlays) + Recharts (Dispute Analytics)
* **Icons & Fonts**: Lucide React Icons + Outfit & Inter Fonts
* **Deployment**: Vercel / Netlify / Docker + Nginx

---

## 🚀 Quick Start Guide

### Prerequisites
* **Node.js** (v18 or higher)
* **npm** or **yarn**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/saishree2426/land-disputes-monitorization.git
   cd land-disputes-monitorization
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173`.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🐳 Docker Deployment

A production-ready `Dockerfile` and `nginx.conf` are included:

```bash
# Build Docker image
docker build -t land-disputes-monitor:latest .

# Run container on port 8080
docker run -d -p 8080:80 --name land-dispute-app land-disputes-monitor:latest
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Developed By

**Sai Shree**  
GitHub: [@saishree2426](https://github.com/saishree2426)  
Repository: [land-disputes-monitorization](https://github.com/saishree2426/land-disputes-monitorization)
