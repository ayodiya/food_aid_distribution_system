import { Queue } from "bullmq";
import { connection } from "./redis.ts";

export const approvalQueue = new Queue("aid_approval", { connection });
