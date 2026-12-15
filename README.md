# 🛡️ Natural Language Security Control

> Control a home-security system in plain English: *"arm the system in away mode"*, *"add user Sarah with PIN 4321"*, *"my mother-in-law is coming to stay"*.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js_20-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=flat-square&logo=jest&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

A small microservice system that turns free-text commands into structured actions on a security system. A typed Express backend parses intent and entities, calls the matching control API, and returns what it did. A Next.js frontend gives you a command box, example prompts and a history of executed commands.

## ✨ Highlights

- **Intent + entity extraction** for `ARM_SYSTEM`, `DISARM_SYSTEM`, `ADD_USER`, `REMOVE_USER`, `LIST_USERS`, with a confidence score and an `UNKNOWN` fallback. It pulls out arm mode (`away` / `home` / `stay`), user names and PINs.
- **Security by default**: PINs are masked in logs, API responses and error messages; Helmet headers, CORS and request-size limits; every input is validated with **Zod**.
- **Observability**: structured JSON logs with a **correlation ID per request**, request-duration logging and a `/healthz` endpoint wired to Docker health checks.
- **Layered backend**: routes → services → middleware → utils, each one unit-tested with **Jest** (NLP patterns, business logic, storage, routes, logger).
- **One-command run** with Docker Compose (backend + frontend on a shared network).

## 🏗️ Architecture

```mermaid
flowchart LR
    U[User] -->|"arm the system in away mode"| FE[Next.js UI<br/>command box + history]
    FE -->|POST /nl/execute| NL[NL route]
    NL --> P[NLP service<br/>intent + entities]
    P -->|ARM_SYSTEM, mode=away| S[Security API service]
    S --> M[(In-memory store)]
    S --> NL
    NL -->|result + masked PINs| FE
    subgraph Express backend
      NL
      P
      S
      M
    end
```

## 🔌 API

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/nl/execute` | Parse a natural-language command and run it |
| `POST` | `/api/arm-system` | Arm the system (`mode`: away / home / stay) |
| `POST` | `/api/disarm-system` | Disarm the system |
| `POST` | `/api/add-user` | Add a user with a PIN |
| `POST` | `/api/remove-user` | Remove a user |
| `GET`  | `/api/list-users` | List users (PINs masked) |
| `GET`  | `/healthz` | Health check |

```bash
curl -X POST http://localhost:8080/nl/execute \
  -H "Content-Type: application/json" \
  -d '{"text": "add user Sarah with pin 4321"}'
```

## 🚀 Run it

```bash
# Everything in containers
docker compose up --build
# Backend → http://localhost:8080   Frontend → http://localhost:3005

# Or run the backend locally
cd backend
npm install
npm run dev
```

## 🧪 Tests

```bash
cd backend
npm test               # all unit + route tests
npm run test:coverage  # with coverage report
```

More detail: [ARCHITECTURE.md](ARCHITECTURE.md) · [TESTING.md](TESTING.md)

## 🗺️ What I'd add next

- Swap the regex intent parser for an LLM with function calling, keeping the regex parser as a fast path and fallback
- PostgreSQL + Redis instead of in-memory storage so the backend can scale horizontally
- WebSocket push for live system-state updates

---

Built by **[Puneet Anurag Pidaparthy](https://www.linkedin.com/in/puneetanurag/)**
