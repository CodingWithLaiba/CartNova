# CartNova

A multi-vendor local grocery marketplace built with the MERN stack.

## Structure

- `server/` - Express API
- `client/` - React (Vite) frontend

## Run Locally

CartNova requires two development servers running simultaneously.

### 1. Start the Backend API

Open Terminal 1:

```powershell
cd server
npm install
npm run dev
```

Backend runs at: `http://localhost:5000`

Health check: `http://localhost:5000/health`

### 2. Start the Frontend Client

Open Terminal 2:

```powershell
cd client
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

### 3. Verify Client-Server Connection

Open `http://localhost:5173/`.

The Home page should display:

```text
API Status: ok
```

The frontend fetches the backend health endpoint using the API client helper.

### API

Health check: http://localhost:5000/health
```bash
cd server && npm install && npm run dev
```

### Client

```bash
cd client && npm install && npm run dev
```
## Environment Setup

### Server

Copy `server/.env.example` to `server/.env`.

Configure the MongoDB connection string in `server/.env`.

### Client

Copy `client/.env.example` to `client/.env`.

Set `VITE_API_URL=http://localhost:5000`.

Server secrets are stored locally and must never be committed to GitHub. The client only uses the public API URL.
## Author

Laiba - Course Project