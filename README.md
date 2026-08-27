# 🕸️ Job Recommendation Network

<p align="center">
  <strong>Graph-powered job recommendations based on candidate skills</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white" alt="Node.js and Express" />
  <img src="https://img.shields.io/badge/Database-CognoDB-FF6B35" alt="CognoDB" />
</p>

## 📌 Overview

Job Recommendation Network is a full-stack application that recommends jobs by traversing the relationship between candidates, skills, and job requirements in **CognoDB**. It calculates a match percentage and shows the skills that matched each job.

## ✨ Features

- 🔎 Search recommendations by candidate ID.
- ⚡ Quick demo buttons for sample candidates.
- 📊 Match percentage for every recommended job.
- 🧩 List of matched skills for each position.
- 💡 Feedback that highlights perfect matches, strong matches, and skill gaps.
- 🚀 Fast, cached data fetching with TanStack Query.
- 🔐 Parameterized Cypher queries to protect database operations.

## 🧱 Architecture

```mermaid
flowchart LR
    A[React + Vite] -->|Axios| B[Express API]
    B -->|Parameterized Cypher| C[(CognoDB Graph Database)]
    C --> B
    B --> A
```

### Data Model

```text
(Candidate)-[:HAS_SKILL]->(Skill)<-[:REQUIRES]-(Job)-[:OFFERED_BY]->(Company)
```

| Entity | Purpose |
| --- | --- |
| `Candidate` | Person looking for job recommendations |
| `Skill` | A technical or professional skill |
| `Job` | Position with required skills |
| `Company` | Organization offering a position |

| Relationship | Meaning |
| --- | --- |
| `:HAS_SKILL` | Candidate owns a skill |
| `:REQUIRES` | Job requires a skill |
| `:OFFERED_BY` | Job is offered by a company |

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS 4 |
| Data fetching | TanStack Query, Axios |
| Backend | Node.js, Express.js, CORS, dotenv |
| Database | CognoDB, OpenCypher over Bolt |
| Database driver | `neo4j-driver` |

## 📂 Project Structure

```text
job-recommendation-network/
├── client/
│   ├── src/
│   │   ├── features/recommendations/
│   │   │   ├── components/       # Job cards and demo controls
│   │   │   └── hooks/            # Recommendation data fetching
│   │   ├── App.jsx
│   │   ├── index.css             # Tailwind entrypoint
│   │   └── main.jsx
│   └── vite.config.js
└── server/
    └── src/
        ├── config/db.js          # CognoDB connection
        ├── seed.js               # Sample graph data
        └── server.js             # Express API
```

## ⚙️ Requirements

- Node.js 20 or later
- npm
- A CognoDB instance and its Bolt connection details

## 🔐 Environment Variables

Create `server/.env`:

```env
PORT=5000
COGNODB_URI=bolt+s://your-cognodb-instance-url:7687
COGNODB_USERNAME=cognodb
COGNODB_PASSWORD=your_secure_password
```

## 🚀 Getting Started

### 1. Install backend dependencies

```bash
cd server
npm install
```

### 2. Seed the graph

```bash
node src/seed.js
```

### 3. Start the API

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 4. Install and start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs at `http://localhost:5173`.

## 🔌 API Endpoint

```http
GET /api/recommendations/:candidateId
```

Example:

```bash
curl http://localhost:5000/api/recommendations/C001
```

## ⚡ Recommendation Query

The API finds shared skills, counts the job's required skills, and calculates the match percentage:

```cypher
MATCH (c:Candidate {id: $candidateId})-[:HAS_SKILL]->(s:Skill)<-[:REQUIRES]-(j:Job)
WITH c, j, count(s) AS matchedSkillsCount, collect(s.name) AS matchedSkillsList
MATCH (j)-[:REQUIRES]->(totalSkills:Skill)
WITH c, j, matchedSkillsCount, matchedSkillsList, count(totalSkills) AS totalRequiredSkills
RETURN
  j.id AS id,
  j.title AS title,
  j.level AS level,
  j.location AS location,
  j.remote AS remote,
  toInteger(matchedSkillsCount) AS matchedSkillsCount,
  toInteger(totalRequiredSkills) AS totalRequiredSkills,
  round((toInteger(matchedSkillsCount) * 100.0 / totalRequiredSkills)) AS matchPercentage,
  matchedSkillsList
ORDER BY matchPercentage DESC;
```

## 🧪 Useful Commands

| Command | Location | Purpose |
| --- | --- | --- |
| `npm run dev` | `client` | Start Vite development server |
| `npm run build` | `client` | Create a production build |
| `npm run lint` | `client` | Check frontend code |
| `npm run dev` | `server` | Start the API with Nodemon |
| `npm run seed` | `server` | Seed sample graph data |

## 📄 License

This project is provided for educational and demonstration purposes.
