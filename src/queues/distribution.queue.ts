import { Queue } from "bullmq";
import { connection } from "./redis.ts";

export const distributionQueue = new Queue("aid_distribution", { connection });
