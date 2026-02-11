import { Worker } from "bullmq";
import { connection } from "../queues/redis.ts";

new Worker(
  "aid_approval",
  async (job) => {
    console.log("Waiting for approval:", job.data);

    // Simulate admin approval delay
    await new Promise((r) => setTimeout(r, 3000));

    if (job.data.familySize > 8) {
      throw new Error("High risk request - manual review required");
    }

    return {
      ...job.data,
      approved: true,
    };
  },
  { connection },
);
