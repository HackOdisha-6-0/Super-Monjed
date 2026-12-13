<div align="center">
  <img src="./frontend/public/logo.svg" alt="Super MONJED logo" width="120"/>

# SUPER MONJED

### Integrated Disaster Early Warning & Community Healthcare Platform

**Risk Intelligence · Health Guidance · Human Support**

[![Repository](https://img.shields.io/badge/GitHub-Super_MONJED-181717?style=for-the-badge&logo=github)](https://github.com/HackOdisha-6-0/Super-Monjed)
[![Live Demo](https://img.shields.io/badge/Live-Demo-2563eb?style=for-the-badge&logo=githubpages&logoColor=white)](https://hackodisha-6-0.github.io/Super-Monjed/)
[![Healthcare](https://img.shields.io/badge/Feature-Healthcare-0d9488?style=for-the-badge&logo=heart)](https://github.com/HackOdisha-6-0/Super-Monjed#healthcare-page)

</div>

## About

Super MONJED combines the MONJED disaster-resilience platform with healthcare features inspired by MedX. It brings flood and earthquake intelligence, community reporting, volunteer coordination, rescue support, offline clinical guidance, and emergency access into one MONJED-designed experience.

> **The system decides. AI communicates. Clinical tools support people and do not replace licensed medical professionals.**

## Key Features

- Independent flood and earthquake risk assessment
- Zone-specific early-warning decisions
- Public map, report, and help access — no login or signup for citizens (`/login` redirects straight to `/map`)
- Community disaster reports and evidence
- Accessibility-aware assistance and volunteer matching
- Rescue robot command and digital-twin workflows
- SMS and email alert delivery
- Offline-first healthcare triage hub
- Malaria, mpox, cholera, schistosomiasis, and tuberculosis protocol summaries
- Red-flag warnings and African emergency numbers
- Doctor, prescription, pharmacy, laboratory, radiology, maternal, and child-care service cards
- JWT authentication and OTP verification for volunteer and staff accounts only
- Parallel agent-swarm mission control at `/swarm`

## Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwindcss&logoColor=white)

### Backend and Data

![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Pydantic](https://img.shields.io/badge/Pydantic-E92063?logo=pydantic&logoColor=white)

### Intelligence and Communications

![OpenAI](https://img.shields.io/badge/OpenAI-412991?logo=openai&logoColor=white)
![Resend](https://img.shields.io/badge/Resend-000000?logo=resend&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

| Area | Technologies |
|---|---|
| Frontend | React 19, Vite 8, React Router 7, Leaflet, Three.js, Tailwind CSS |
| Backend | Python, FastAPI, Uvicorn, Pydantic |
| Database | MongoDB, PyMongo |
| AI and Communications | OpenAI, Resend, SMTP, Africa's Talking SMS |
| Authentication | JWT, OTP verification |
| Risk Data | GDACS, NASA POWER, USGS |
| Healthcare Knowledge | Offline African priority-disease guidance |
| Hardware | Arduino rescue robot transmitter and receiver |
| Deployment | Render and Vercel |

## Integration Flow

```text
MONJED Hazard and Community Intelligence
                  |
                  v
Deterministic Risk and Decision Engine
                  |
                  +-------------------------+
                  v                         v
Human Assistance and Rescue         Healthcare Guidance
                  |                         |
                  v                         v
Volunteer Matching / Robot            Triage / Services
                  |                         |
                  +------------+------------+
                               v
                    SMS, Email, Web, and Emergency Access
```

## Project Structure

```text
backend/     FastAPI application, API routes, risk services, and decision logic
frontend/    MONJED-themed React and Vite application
AI/          AI alert integration and independent risk engines
database/    MongoDB repositories and initialization
docs/        Rescue robot reports and documentation
Hardware/    Arduino rescue robot firmware
```

## Healthcare Page

Visit `/healthcare` for:

- Offline symptom-keyword triage
- Malaria, mpox, cholera, schistosomiasis, and tuberculosis guidance
- Red-flag warnings
- African emergency telephone numbers
- Doctor, prescription, pharmacy, laboratory, radiology, maternal, and child-care service cards

The initial integration uses static, auditable local guidance. It does not send symptoms to an external service or expose third-party API keys.

## Agent Swarm

Super MONJED includes a `/swarm` mission-control page and backend APIs:

- `GET /swarm/status` — reports swarm health and available agents
- `GET /swarm/tasks` — lists active mission tasks
- `POST /swarm/tasks` — creates a coordinated mission
- Live static route: `/#/swarm`

The swarm separates responsibilities across coordinator, risk, health, rescue, and communications agents. The initial implementation provides auditable task orchestration and parallel CI validation; it does not execute autonomous real-world medical or emergency actions.

The GitHub Actions workflow runs frontend build, frontend lint, and backend startup checks as parallel jobs before deployment.

### Swarm Extensions

Super MONJED now includes installable Chrome and VS Code swarm clients:

- `extensions/chrome` — Manifest V3 browser popup for live API status and mission launch
- `extensions/vscode` — VS Code commands for mission creation, status checks, and dashboard access
- Live `/swarm/fleet` API for connected robots, drones, volunteers, and medical units
- Global swarm beacon across every Super-Monjed page

See [the extension setup guide](./extensions/README.md).

## Getting Started

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
DEMO_MODE=true ENVIRONMENT=development python3 -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

API documentation: http://127.0.0.1:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE_URL=http://127.0.0.1:8000` in `frontend/.env`.

## Repository

- GitHub: https://github.com/HackOdisha-6-0/Super-Monjed
- Healthcare route: `/healthcare`
