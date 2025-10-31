# Global Collab (Offline-ready)

## What this is
A full-stack demo project (React frontend + Express backend) that stores data offline using JSON files.
It is configured so you can run **both frontend and backend with one command**.

## How to run (Windows / macOS / Linux)
1. Extract the zip.
2. Open a terminal and `cd` into the extracted `global-collab` folder.
3. Install dependencies (this will install root dependency and also frontend/backend deps):
   ```
   npm install
   npm install --prefix frontend
   npm install --prefix backend
   ```
   (You can also just run `npm install` in root and then `npm install` inside `frontend` and `backend`.)
4. Start both servers:
   ```
   npm run dev
   ```
5. Frontend: http://localhost:3000  
   Backend API: http://localhost:5000/api/projects

## Notes
- Data is stored **locally** in `backend/data/projects.json` and `backend/data/users.json`.
- This is a hackathon/demo setup — not production-ready (e.g., passwords are not hashed).
- To stop: press Ctrl+C in the terminal.

If you need a single `npm install` at root to automatically install sub-dependencies, run:
```
npm install
npm install --prefix frontend
npm install --prefix backend
```
