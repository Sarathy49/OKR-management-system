# Viva Goals-Inspired OKR Tracker Frontend

This is a modern, interactive React frontend for your OKR/goal management system, inspired by Microsoft Viva Goals.

## Features
- Create, view, and manage objectives, tasks, and subtasks
- AI-powered input and task generation
- Progress tracking and review flows
- Reminders for upcoming/incomplete subtasks
- Professional, enterprise-grade UI (Material-UI)

## Setup

1. **Install dependencies:**

   ```sh
   cd frontend
   npm install
   ```

2. **Start the development server:**

   ```sh
   npm start
   ```

   The app will run at [http://localhost:3000](http://localhost:3000).

3. **Backend requirements:**
   - The backend API (FastAPI, see `api_server.py`) must be running and accessible at the same host/port or proxied to `/api` and `/reminders` endpoints.
   - See backend files for API details.

## Project Structure
- `src/components/ObjectiveForm.js` — Create new objectives
- `src/components/ObjectivesDashboard.js` — List and track objectives
- `src/components/TasksView.js` — View/manage tasks and subtasks
- `src/components/RemindersPanel.js` — Check reminders
- `src/App.js` — Main app shell and navigation

## Customization
- The UI uses Material-UI and can be themed via `src/index.js`.
- API endpoints can be changed in the axios calls if your backend is hosted elsewhere.

---

For any issues, ensure your backend is running and accessible. The frontend expects the API described in `api_server.py`. 