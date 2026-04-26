<div align="center">
  
# ⚖️ Madison Legal — Website

**The public-facing marketing site for Madison Legal, showcasing AI-driven legal automation.**

[![Live Site](https://img.shields.io/badge/🌐_Live-madisonlegal.ai-0A66C2?style=for-the-badge)](https://madisonlegal.ai/)
[![Framework](https://img.shields.io/badge/Framework-React_/_Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Status](https://img.shields.io/badge/Status-Active-2ea44f?style=for-the-badge)](https://madisonlegal.ai/)

_A blazing-fast, single-page React application that introduces potential clients to Madison Legal's suite of AI-powered automation tools for law firms._

---

</div>

## 🌟 Overview

This repository contains the **public marketing website** for Madison Legal. It serves as the primary entry point for prospective clients, showcasing interactive demos of automation workflows, company information, and a booking flow. The site is built as a static SPA using **Vite + React**, styled with **Tailwind CSS**, and enhanced with **Framer Motion** animations. In production, it is served as a static bundle behind **Nginx** inside a Docker container.

---

## 🛠️ Technology Stack

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion"/>
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router"/>
  <img src="https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" alt="Nginx"/>
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker"/>
  <img src="https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge" alt="Lucide"/>
</p>

---

## 📄 Pages & Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | **Home** | Landing page with hero section, value propositions, and call-to-action |
| `/demo` | **Demo Hub** | Entry point to explore automation demos by practice area |
| `/demo/administrative` | **Administrative Demos** | Meeting-to-Clio, Pre-Meeting Summary, and other admin tools |
| `/demo/ip-law` | **IP Law Demos** | Patentability analysis and figure conversion demos |
| `/demo/pi-law` | **PI Law Demos** | Medical contradiction and bill reconciliation demos |
| `/demo/...` | **Individual Demos** | Interactive walkthroughs: `MeetingToClio`, `PreMeetingSummary`, `ClioIntake`, `PatentabilityAnalysis`, `FigureConversion`, `MedicalContradiction`, `ReconciliateBills` |
| `/how-automation-works` | **How It Works** | Visual explanation of the automation pipeline |
| `/meet-the-founders` | **Meet the Founders** | Team bios and company background |
| `/book-a-demo` | **Book a Demo** | Interactive form for scheduling a consultation |
| `/security` | **Security** | Security practices and data handling policies |
| `/privacy-policy` | **Privacy Policy** | Full privacy policy (rendered from Markdown) |
| `/terms-and-conditions` | **Terms & Conditions** | Full terms of service (rendered from Markdown) |

---

## 🏗️ Repository Structure

| Directory / File | Description | Primary Tech |
| :--- | :--- | :--- |
| **`src/pages/`** | Top-level page components for each route | `React / JSX` |
| **`src/pages/demo/`** | Interactive demo page components with simulated workflow walkthroughs | `React / JSX` |
| **`src/components/layout/`** | Shared layout components (Navbar, Footer) | `React / JSX` |
| **`src/components/ui/`** | Reusable UI primitives (Button, Card, etc.) | `React / CVA` |
| **`src/content/`** | Markdown content files for Privacy Policy & Terms | `Markdown` |
| **`src/assets/`** | Images, logos, and media assets | `Images / Video` |
| **`src/lib/`** | Shared utilities (`cn()` helper, etc.) | `JavaScript` |
| **`public/`** | Static assets (favicon, robots.txt) | `HTML / Static` |
| **`Dockerfile`** | Multi-stage build: Node → Nginx static serve | `Docker` |
| **`nginx.conf`** | SPA-friendly Nginx config (React Router fallback) | `Nginx` |
| **`tailwind.config.js`** | Custom Tailwind theme with brand colors | `Tailwind` |
| **`vite.config.js`** | Vite configuration with React plugin and path aliases | `Vite` |

---

## ⚙️ Configuration

API endpoints are **excluded from version control** for security. To configure:

1. Navigate to `src/config/`.
2. Copy `api.example.js` → `api.js`.
3. Fill in the required endpoint URLs.

```bash
cp src/config/api.example.js src/config/api.js
```

---

## 🚀 Running the Application

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### ⚡ Quick Start (Development)

```bash
# Install dependencies
npm install

# Start the Vite dev server with HMR
npm run dev
```

### 📦 Production Build

```bash
# Generate optimized static files to /dist
npm run build

# Preview the production build locally
npm run preview
```

### 🐳 Docker (Production)

```bash
# Build and run the Nginx-served container
docker build -t madison-website .
docker run -p 80:80 madison-website
```

> **Note:** In production, this container is orchestrated by the `MadisonLegalInfra` repo via Docker Compose behind the Traefik reverse proxy at `madisonlegal.ai`.

---

## 🔄 CI/CD

Deployments are fully automated via **GitHub Actions**. On every push to `main`:

1. GitHub Actions SSHs into the production server.
2. The **deploy coordinator** debounces rapid pushes (60s window).
3. The repo is pulled, the Docker image is rebuilt, and the container is restarted.

The workflow file lives at `.github/workflows/deploy.yml`.

---

<div align="center">
  <i>Developed and engineered by Stephen Giang & NextFlow Solutions.</i>
</div>
