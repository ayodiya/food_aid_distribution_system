import { Worker } from "bullmq";
import { connection } from "../queues/redis.ts";
import type { AidRequest } from "../queues/request.queue.ts";

new Worker<AidRequest>(
  "aid_request",
  async (job) => {
    console.log("Validating request:", job.data);

    if (!job.data.location || !job.data.familySize) {
      throw new Error("Invalid request data");
    }

    return job.data;
  },
  { connection, concurrency: 5 },
);
