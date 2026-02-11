import { Worker } from "bullmq";
import { connection } from "../queues/redis.ts";
import { allocateFood, getStock } from "../queues/stock.ts";

new Worker(
  "aid_distribution",
  async (job) => {
    const amountNeeded = job.data.familySize; // for example 1 unit per family member
    const stockAvailable = await getStock();

    console.log(
      `Job ${job.id}: Stock available: ${stockAvailable}, amount needed: ${amountNeeded}`,
    );

    const allocated = await allocateFood(amountNeeded);

    if (!allocated) {
      throw new Error("Insufficient food stock");
    }

    console.log(`Distributed ${amountNeeded} units to ${job.data.location}`);
    return { delivered: amountNeeded, remainingStock: await getStock() };
  },
  { connection, limiter: { max: 5, duration: 1000 } },
);
