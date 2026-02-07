# ELL887 – Cloud Computing Assignment

This repository contains the solutions for Part 1, Part 2, and Part 3 of the ELL887 assignment. It demonstrates containerized application development using Docker, a Bun + Elysia backend with Drizzle ORM, and a Kubernetes deployment using kind.

## Table of contents

- Part 1 — Static web app (Nginx + Docker)
- Part 2 — Backend (Bun, Elysia, Drizzle ORM, Docker Compose)
- Part 3 — Kubernetes deployment (kind)
- Assumptions
- Limitations
- Quick start

## Project structure

```
.
├── Dockerfile
├── Dockerfile.dev
├── docker-compose.yaml
├── docker-compose.dev.yaml
├── drizzle.config.ts
├── package.json
├── Readme.md
├── README.md
├── Repo_link.md
├── start.sh
├── tsconfig.json
├── drizzle/
│   ├── 0000_clever_jean_grey.sql
│   └── meta/
│       ├── _journal.json
│       └── 0000_snapshot.json
└── src/
    ├── index.ts
    └── db/
        └── schema.ts
```

---

## Part 1 — Static Web Application (Nginx + Docker)

### Objective

Create a static web application served by Nginx, containerize it, and expose it at the `/ELL887/` path.

### Implementation

- `index.html` contains a simple "Hello World" message.
- `nginx.conf` configures Nginx to serve the app at `/ELL887/`.
- A custom `Dockerfile` builds an Nginx image with the site contents.

### Project files (example)

```
Dockerfile
nginx.conf
index.html
```

### Docker commands

```bash
docker build -t ng:latest .
docker run --rm -p 8080:8080 ng:latest
```

Access the application at:

```
http://localhost:8080/ELL887/
```

Verify with curl:

```bash
curl http://localhost:8080/ELL887/
```

---

## Part 2 — Backend Application (Bun, Elysia, Drizzle)

### Objective

Build a backend service using Bun and Elysia.js, integrate a database with Drizzle ORM, and orchestrate with Docker Compose.

### Technologies

- Bun — JavaScript runtime
- Elysia.js — Backend framework
- Drizzle ORM — Database ORM
- Docker Compose — Multi-container orchestration

### Typical commands used

```bash
bun create elysia .
docker compose run --rm backend sh -c "bunx drizzle-kit migrate"
docker compose build
docker compose up
docker ps -a
```

The backend is typically available at:

```
http://localhost:3001
```

Notes:

- A simple counter is displayed on the page and increments on each reload (demo behavior).
- docker image pushed is available to see at:https://hub.docker.com/repository/docker/sumik1999/ell887/general

### Publishing an image (example)

```bash
docker build -t ell887-nginx .
docker tag ell887-nginx sumik1999/ell887:latest
docker push sumik1999/ell887:latest
```

---

## Part 3 — Kubernetes Deployment (kind)

### Objective

Deploy the application to a local Kubernetes cluster created with kind, using images from Docker Hub and managing resources with `kubectl`.

### Implementation notes

- A kind cluster was created with two replicas for local testing.
- Kubernetes manifests (e.g., `full-deployment.yaml`) were used to create Deployments, Services, and related resources.
- Rolling restarts and pod inspection were used to manage/deploy updates.

### Useful kubectl commands

```bash
kubectl apply -f full-deployment.yaml
kubectl rollout restart deployment backend-app -n cloud-assignment
kubectl get pods -n cloud-assignment
```

Result: pods were created and managed in the `cloud-assignment` namespace; rolling restarts were used for deployment updates.

---

## Assumptions

- The applications are intended for local development 
- Nginx is used to serve static content only.
- Kubernetes access is assumed via NodePort or local cluster networking.
- Only two replicas are used unless as specified in manifests.

## Limitations

- No HTTPS/TLS configuration is implemented.
- No authentication/authorization exists.
- No health/readiness/liveness probes are configured.
- No monitoring or logging stack is included.
- Backend autoscaling and production-grade database persistence are not configured.
- Error handling is minimal and intended for demonstration purposes only.
- Kubernetes manifests are not production-hardened.

---

## Quick start

1. Build and run the static site (Part 1):

```bash
docker build -t ng:latest .
docker run --rm -p 8080:8080 ng:latest
```

2. Start backend and database (Part 2):

```bash
docker compose up --build
```

3. Deploy to kind (Part 3):

```bash
# create cluster with kind (if not created)
kind create cluster --name cloud-assignment
kubectl apply -f full-deployment.yaml
```
