.

🚑 SDG Food Aid Distribution System (BullMQ + TypeScript)

A scalable distributed job processing system built with BullMQ, TypeScript, Redis, Express, Docker, and Bull Board Dashboard that simulates food aid request processing, approval workflows, and distribution tracking — solving UN SDG Goal 2: Zero Hunger.

🎯 Problem Being Solved (SDG Alignment)

This system models a real-world humanitarian logistics pipeline:

Families submit food aid requests → requests are validated → approvals happen → food stock is allocated → distribution occurs → real-time queue monitoring.

This aligns with:

UN Sustainable Development Goal #2 – Zero Hunger

By building resilient, scalable background processing pipelines, humanitarian operations can:

Avoid bottlenecks

Ensure fairness

Prevent over-distribution

Maintain accountability

Track operational metrics

🧠 What This Project Demonstrates

This project proves deep understanding of BullMQ and distributed job systems, including:

✔ Queue-based background job processing

✔ Workflow orchestration using FlowProducer

✔ Worker pipelines

✔ Job dependency chaining

✔ Rate limiting & retries

✔ Failure handling & retries

✔ Redis atomic stock control

✔ Bull Board monitoring dashboard

✔ Dockerized infrastructure

✔ API-driven job creation

✔ Concurrency control

🏗 System Architecture
Client → Express API → BullMQ Queues → Redis → Workers → Distribution Logic
                         ↓
                  Bull Board Dashboard

Workflow Pipeline
Aid Request → Validation → Approval → Distribution → Stock Reduction

⚙ Tech Stack
Layer	Technology
Runtime	Node.js
Language	TypeScript
API	Express.js
Queue System	BullMQ
Data Store	Redis
Monitoring	Bull Board
Containerization	Docker + Docker Compose
Process Manager	Nodemon
📁 Project Structure
src/
 ├── api/
 │   └── server.ts
 ├── queues/
 │   ├── redis.ts
 │   ├── request.queue.ts
 │   ├── approval.queue.ts
 │   ├── distribution.queue.ts
 │   └── stock.ts
 ├── workers/
 │   ├── request.worker.ts
 │   ├── approval.worker.ts
 │   └── distribution.worker.ts
 ├── flows/
 │   └── aid.flow.ts
 ├── events/
 │   └── queue.events.ts
 ├── dashboard.ts
 └── index.ts

🔄 Workflow Logic
1️⃣ Aid Request API

Creates a new job flow:

POST /api/requests


Payload:

{
  "location": "Lagos",
  "familySize": 5,
  "urgency": "high"
}


Triggers:

request → approval → distribution

2️⃣ Validation Worker

Validates requests and pushes jobs forward:

aid_request → aid_approval

3️⃣ Approval Worker

Simulates human approval:

aid_approval → aid_distribution


Includes rejection logic for large families.

4️⃣ Distribution Worker

Atomically checks Redis stock

Allocates food

Deducts inventory

Ensures zero over-distribution.

📊 BullMQ Dashboard

Real-time queue monitoring via Bull Board.

http://localhost:3000/admin/queues


Features:

Job states

Retry counts

Failures

Execution timing

Queue health

🧪 Job Idempotency & Duplication Protection

The system ensures:

No duplicate job processing

Safe retries

Atomic stock operations

Exactly-once distribution logic

🐳 Docker Setup
Start Full System
docker-compose up --build


Services:

API Server

Redis

Bull Board Dashboard

⚡ Local Development
1️⃣ Install Dependencies
npm install

2️⃣ Start Redis
redis-server

3️⃣ Start Dev Server
npm run dev

🔌 Environment Variables
REDIS_HOST=localhost
REDIS_PORT=6379

🚀 API Endpoints
Create Aid Request
POST /api/requests

{
  "location": "Ibadan",
  "familySize": 4,
  "urgency": "medium"
}

View Dashboard
GET /admin/queues

🛡 Reliability Engineering

Retry strategy with exponential backoff

Distributed worker processing

Redis atomic transactions

Rate limiting

Job concurrency control

🧠 Key Concepts Demonstrated

Distributed job queues

Message driven architecture

Event-driven pipelines

Background task orchestration

High throughput job processing

Real-time monitoring

Scalable API-to-worker pipeline

🌍 Real World Use Cases

Disaster relief logistics

Food bank distribution

Emergency aid coordination

NGO workflow automation

Supply chain task orchestration

Financial disbursement systems

🧠 Why This Project Matters

This project shows:

Advanced backend engineering capability beyond CRUD APIs.

It demonstrates:

Production-grade queue pipelines

Scalable distributed processing

Real-time monitoring

Resilient workflow orchestration

🧑‍💻 Author

Ayodeji Oludiya
Senior Full Stack Engineer | Distributed Systems | Queue Architecture | AI Engineer

