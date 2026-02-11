import express from "express";
import cors from "cors";

// API
import apiApp from "./api/server.ts";

// Workers (just import to start them)
import "./workers/request.worker.ts";
import "./workers/approval.worker.ts";
import "./workers/distribution.worker.ts";

// Queue events (optional)
import "./events/queue.events.ts";

// Queues
import { requestQueue } from "./queues/request.queue.ts";
import { approvalQueue } from "./queues/approval.queue.ts";
import { distributionQueue } from "./queues/distribution.queue.ts";
import { setStock } from "./queues/stock.ts";

// Bull Board
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { ExpressAdapter } from "@bull-board/express";

const PORT = 3000;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", apiApp);

// Bull Board
const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

createBullBoard({
  queues: [
    new BullMQAdapter(requestQueue),
    new BullMQAdapter(approvalQueue),
    new BullMQAdapter(distributionQueue),
  ],
  serverAdapter,
});

app.use("/admin/queues", serverAdapter.getRouter());

app.listen(PORT, async () => {
  await setStock(20);
  console.log(`🚀 API running at http://localhost:${PORT}`);
  console.log(`📊 Bull Board running at http://localhost:${PORT}/admin/queues`);
});
