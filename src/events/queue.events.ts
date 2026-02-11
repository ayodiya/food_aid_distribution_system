import { QueueEvents } from "bullmq";
import { connection } from "../queues/redis.ts";

["aid_request", "aid_approval", "aid_distribution"].forEach((queue) => {
  const events = new QueueEvents(queue, { connection });

  events.on("completed", ({ jobId }) => {
    console.log(`✅ ${queue} job ${jobId} completed`);
  });

  events.on("failed", ({ jobId, failedReason }) => {
    console.log(`❌ ${queue} job ${jobId} failed: ${failedReason}`);
  });
});
