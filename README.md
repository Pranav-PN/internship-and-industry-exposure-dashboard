# internship-and-industry-exposure-dashboard

A modern multi-page internship discovery platform built for students to explore companies, compare internship programs, publish talent profiles, track applications, and share reviews without needing a database.

## Overview

This project is designed as a polished student-facing web experience rather than a basic analytics dashboard. It combines:

- a rich React frontend with animated, editorial-style pages
- an Express backend with local JSON persistence
- a frictionless demo login flow
- company, program, review, and talent-profile exploration

Everything works without MongoDB. User activity is stored locally in a JSON file inside the project.

## Features

### Student Experience
- Browse a modern multi-page internship website
- Explore companies with detailed profile pages
- Explore internship programs with separate detail pages
- Compare internship patterns through interactive visual sections
- Create and manage a personal application tracker
- Publish a talent profile that companies can browse
- Write reviews for companies and internship programs
- Comment on reviews
- Like reviews and engage with community content

### Authentication
- Demo-style login flow
- Any email and any password can be used to log in
- New users are auto-created locally on first login
- No external auth provider required

### Data Storage
- No database setup required
- Data is persisted in:
  - `backend/data/store.json`
- Stored data includes:
  - users
  - reviews
  - comments
  - applications
  - talent profiles

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Custom CSS animations and hover effects

### Backend
- Node.js
- Express
- JSON file-based storage

## Project Structure

```bash
internship-and-industry-exposure-dashboard/
├── backend/
│   ├── data/
│   │   ├── store.js
│   │   └── store.json
│   ├── middleware/
│   ├── routes/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
