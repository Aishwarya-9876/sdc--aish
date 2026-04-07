# BuildSpace - SDC HackWeek Dev Hackathon
BuildSpace, a responsive web application, that brings together 
developer profiles, project collaboration, and opportunity discovery into a unified platform. 

## Tech Stack

- **Frontend:** React (Vite), plain advanced CSS (no Tailwind), Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose

## Core Features

### 1) Developer Profiles
Users can:
- create and view developer profiles
- add title, bio, skills, interests, and project history
- include social links (GitHub, LinkedIn)

### 2) Project & Team Formation
Users can:
- create projects with description, tech stack, owner, and status
- add initial collaborators
- join existing projects as collaborators

### 3) Opportunity Board
Users can:
- post opportunities in three categories:
  - Looking for teammates
  - Hiring for project roles
  - Hackathon team openings
- browse all available opportunities and required skills

### 4) Interactive Feed / Dashboard
Dashboard provides:
- latest updates across profiles, projects, and opportunities
- a community snapshot (counts of profiles/projects/opportunities)
- a dynamic and community-driven home experience

## UI/UX Highlights

- modern, colorful design system with gradients and depth
- responsive layout for desktop/tablet/mobile
- reusable component-based frontend architecture (`components` + `pages`)
- dark/light **theme toggle** with preference persistence (`localStorage`)
- search and filtering for profiles, projects, and opportunities

## Project Structure

```text
HackWeek/
  client/                  # React frontend
    src/
      components/          # Reusable UI blocks (header, tabs, etc.)
      pages/               # Feature pages (Dashboard, Profiles, Projects, Opportunities)
      services/            # API integration layer
      utils/               # Shared helpers
  server/                  # Express + Mongo backend
    models/                # Mongoose schemas
    routes/                # REST endpoints
    seed.js                # Dummy data seeding script
```

## API Overview

Base URL: `http://localhost:5000/api`

- `GET /health` - API health check
- `GET /feed` - combined latest feed updates
- `GET /profiles` / `POST /profiles` / `PUT /profiles/:id`
- `GET /projects` / `POST /projects`
- `PUT /projects/:id/collaborators`
- `GET /opportunities` / `POST /opportunities`

## Local Setup

### Prerequisites
- Node.js (v20+ recommended)
- npm
- MongoDB running locally

### 1) Install dependencies

From project root:

```bash
cd client
npm install

cd ../server
npm install
```


### 2) Seed dummy data 

```bash
cd server
node seed.js
```

This inserts:
- 3 profiles
- 3 projects
- 3 opportunities

### 3) Run backend

```bash
cd server
npm run dev
```

Backend runs on `http://localhost:5000`.

### 4) Run frontend

```bash
cd client
npm run dev
```


## Current Status

- MERN architecture implemented
- responsive frontend completed with modern UI
- all required core features implemented
- dummy data seeding supported

## Future Enhancements

- authentication and user sessions
- real-time notifications (WebSocket)
- advanced role-based search and filtering
- bookmarking/saving opportunities
- deployment (Vercel + Render/Railway + MongoDB Atlas)


## Developed By

Maloth Aishwary (ME23B138)

## Disclaimer

All rights reserved. This project and its contents are the intellectual property of the developer(Aishwarya).

