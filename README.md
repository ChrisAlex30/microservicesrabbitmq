# Microservices RabbitMQ Demo

A simple event-driven microservices project built with:

* Node.js
* TypeScript
* Docker
* Docker Compose
* RabbitMQ
* MongoDB

This project demonstrates:

* Multi-service architecture
* Async communication using RabbitMQ
* Producer/Consumer pattern
* Persistent Docker volumes
* Docker Hub image-based deployment
* Container networking with Docker Compose

---

# Architecture

```text
user-service
    ↓
 RabbitMQ Queue
    ↓
task-service
```

## Services

### user-service

Responsible for:

* Creating users
* Publishing task messages to RabbitMQ

### task-service

Responsible for:

* Consuming RabbitMQ messages
* Processing tasks asynchronously
* Simulating email sending

### MongoDB

Used for user persistence.

### RabbitMQ

Used as the message broker between services.

---

# Project Structure

```text
MICROSERVICESRABBITMQ/
│
├── docker-compose.yml
├── README.md
├── .env.example
│
├── user-service/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│
└── task-service/
    ├── Dockerfile
    ├── package.json
    ├── tsconfig.json
    └── src/
```

---

# Docker Hub Images

The project uses prebuilt Docker images hosted on Docker Hub.

## Images

* `chisalex30/user-service:v1`
* `chisalex30/task-service:v1`

---

# Getting Started

## 1. Clone Repository

```bash
git clone <your-github-repo-url>
cd microservicesrabbitmq
```

---

## 2. Start Services

```bash
docker compose up
```

Docker Compose will:

* Pull images from Docker Hub
* Start MongoDB
* Start RabbitMQ
* Start user-service
* Start task-service

---

# RabbitMQ Management UI

Open:

```text
http://localhost:15672
```

Credentials:

```text
username: guest
password: guest
```

---

# API Endpoints

## Create User

### Request

```http
POST /users
```

### Example Body

```json
{
  "name": "Christopher",
  "email": "christopher@example.com"
}
```

---


This publishes a message to RabbitMQ.

The task-service consumes the message asynchronously.

# Persistent Volumes

The project uses Docker volumes for persistence.

## MongoDB Volume

```yaml
mongo-data:/data/db
```

## RabbitMQ Volume

```yaml
rabbitmq-data:/var/lib/rabbitmq
```

This ensures data survives container recreation.

---

# Useful Commands

## Start Services

```bash
docker compose up
```

## Start in Detached Mode

```bash
docker compose up -d
```

## Stop Services

```bash
docker compose down
```

## View Logs

```bash
docker compose logs -f
```

## Rebuild Images

```bash
docker compose up --build
```

---

# Features Demonstrated

* Docker multi-container setup
* Docker networking
* Docker volumes
* Docker Hub integration
* RabbitMQ queues
* Producer/Consumer architecture
* Async background processing
* Event-driven microservices

---

# Future Improvements

Potential upgrades:

* JWT Authentication
* Email service integration
* Retry queues
* Dead Letter Queues (DLQ)
* Nginx API Gateway
* Redis caching
* GitHub Actions CI/CD
* Kubernetes deployment

---

# Author

Christopher K Alexander
