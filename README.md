# Sayanth KV — MERN Stack Developer Portfolio

> **Logic on the server. Precision in the browser.**

A full-stack **MERN (MongoDB, Express.js, React, Node.js)** developer portfolio featuring an interactive WebGL2 GLSL light-tunnel hero, a Matter.js zero-gravity playground mode, tiered project showcases (**Flagship**, **Core**, and **Archive**), and a MongoDB-backed contact & portfolio API.

---

## Key Features

- **Interactive WebGL2 Hero (`LightTunnel.jsx`)**: Custom GLSL fragment shader with pointer steering, click surge waves, and React Strict Mode lifecycle cleanup.
- **Zero-G Play Mode (`usePhysicsPlayground.js`)**: Matter.js physics sandbox that detaches hero typography and buttons into draggable, bouncy bodies with a 20s idle vortex and freehand float sketching.
- **Tiered Project Showcase (`Projects.jsx`)**:
  - **Flagship**: *SoftroniicsSMS* (3-role Admin/Mentor/Intern LMS) & *RepoLens* (AI-assisted repository security & RAG architecture).
  - **Core**: *HireZone* (Skill-matched job portal & ATS), *CoreAI Studio* (Gemini streaming chat & Zod resume extractor), & *Personal Developer Portfolio*.
  - **Archive**: *Fragranzia* (E-commerce storefront & Cloudinary admin) & *Parkora* (Smart parking reservation app).
- **MERN Content & Contact API (`server/`)**:
  - Serves portfolio data from MongoDB Atlas (auto-seeding on first request if empty) with instant local fallback data in the client bundle.
  - Persists visitor messages from the **Direct Message** form in MongoDB (`ContactMessage`) and sends instant email notifications via **Resend** (HTTPS) or **Nodemailer** (SMTP fallback).
- **Responsive & Accessible**: Mobile-first layout with centered mobile views, scroll-progress indicator, active-section nav tracking, and one-click email copy.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite 6, JavaScript (ES6+/JSX), Tailwind CSS v4, Framer Motion, WebGL2 (GLSL), Matter.js, Lucide React |
| **Backend** | Node.js, Express.js, Mongoose, CORS, Dotenv |
| **Database** | MongoDB Atlas |
| **Email** | Resend HTTPS API (production) / Nodemailer (local SMTP fallback) |
| **Deployment** | Vercel (Frontend) & Render (Backend) |

---

## Project Structure

```text
Portfolio-latest/
├── public/
│   ├── projects/                 # Project UI screenshots
│   └── Sayanth_KV_Resume.pdf     # Official downloadable resume
├── src/
│   ├── assets/                   # Portrait & engineering imagery
│   ├── components/portfolio/     # Hero, About, Projects, Engineering, Skills, Experience, Philosophy, Contact, Nav, Loader
│   ├── data/portfolio.js         # Initial portfolio data & client fallback
│   ├── hooks/usePhysicsPlayground.js
│   ├── lib/api.js                # API client for /api/portfolio & /api/contact
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── server/
│   ├── config/db.js              # MongoDB Atlas connection
│   ├── models/                   # Portfolio & ContactMessage Mongoose schemas
│   ├── routes/                   # /api/portfolio & /api/contact routes
│   ├── seed/portfolioData.js     # Standalone MongoDB seed data
│   ├── utils/mailer.js           # Resend & Nodemailer notification service
│   ├── .env.example
│   └── server.js                 # Express app entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/portfolio` | Returns full portfolio data (auto-seeds MongoDB if empty) |
| `GET` | `/api/portfolio/projects` | Returns `projects` and `archiveProjects` arrays |
| `POST` | `/api/contact` | Validates, saves message to MongoDB, and sends email notification |

---

## Local Development

### 1. Clone the repository
```bash
git clone https://github.com/sayanthkv/Portfolio-latest.git
cd Portfolio-latest
```

### 2. Start the Backend (`server/`)
```bash
cd server
npm install
cp .env.example .env
# Add your MONGODB_URI, CLIENT_ORIGIN, and RESEND_API_KEY in .env
npm run dev
```
The API runs on `http://localhost:5000` by default.

### 3. Start the Frontend (`./`)
```bash
cd ..
npm install
npm run dev
```
Vite runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

---

## Environment Variables

### Backend (`server/.env`)
- `PORT` — Server port (default: `5000`)
- `MONGODB_URI` — MongoDB Atlas connection string (**required**)
- `CLIENT_ORIGIN` — Allowed frontend origin(s), comma-separated (e.g. `https://your-site.vercel.app`)
- `RESEND_API_KEY` — Resend API key for HTTPS email delivery on Render
- `NOTIFY_EMAIL` — Destination email for contact notifications (lowercase)
- `EMAIL_USER` / `EMAIL_PASS` — Optional Gmail + App Password fallback for local SMTP

### Frontend (`.env` / Vercel)
- `VITE_API_URL` — Deployed backend base URL (e.g. `https://your-api.onrender.com`)

---

## Deployment

- **Backend (Render Web Service)**:
  - Root Directory: `server`
  - Build Command: `npm install`
  - Start Command: `npm start`
- **Frontend (Vercel)**:
  - Root Directory: `./`
  - Build Command: `npm run build`
  - Output Directory: `dist`

---

## Connect

- **GitHub**: [github.com/sayanthkv](https://github.com/sayanthkv)
- **LinkedIn**: [linkedin.com/in/sayanth-thedeveloper](https://www.linkedin.com/in/sayanth-thedeveloper)
- **Email**: sayanthsajeev363@gmail.com
