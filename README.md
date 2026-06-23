# Highlevel Local Setup

Full-stack scaffold for the interview: **CRA frontend + Node/Express backend + MongoDB (Docker)**.

```
Highlevel/
├── client/              # CRA React frontend (port 3000)
├── server/              # Express + Mongoose API (port 5050)
└── docker-compose.yml   # MongoDB 7 (port 27017)
```

## Prerequisites

- Node 18+
- Docker Desktop running

## 1. Start MongoDB

```bash
cd ~/Documents/Highlevel
docker compose up -d
```

Mongo is now at `mongodb://127.0.0.1:27017/highlevel`.

## 2. Start the backend

```bash
cd ~/Documents/Highlevel/server
npm install
npm run dev        # http://localhost:5050
```

Health check: <http://localhost:5050/api/health>

### API

| Method | Endpoint      | Description            |
|--------|---------------|------------------------|
| GET    | /api/health   | Service health check   |
| GET    | /api/hello    | Returns "Hello World"  |

Add your own resources under `server/src/` using the `models/`, `controllers/`, and `routes/` folders, then register the router in `server/src/app.js`.

## 3. Start the frontend

```bash
cd ~/Documents/Highlevel/client
npm start          # http://localhost:3000
```

The frontend proxies API calls to the backend (see `client/package.json` "proxy").

## Stopping

```bash
docker compose down          # stop Mongo (keeps data)
docker compose down -v       # stop Mongo + delete data
```
