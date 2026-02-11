import { Queue } from "bullmq";
import { connection } from "./redis.ts";

export interface AidRequest {
  location: string;
  familySize: number;
  urgency: "low" | "medium" | "high";
  approved?: boolean;
}

export const requestQueue = new Queue<AidRequest>("aid_request", {
  connection,
  // defaultJobOptions: {
  //   // attempts: 3,
  //   backoff: { type: "exponential", delay: 2000 },
  // },
});
