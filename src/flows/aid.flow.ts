import { FlowProducer } from "bullmq";
import { connection } from "../queues/redis.ts";

export interface AidRequest {
  location: string;
  familySize: number;
  urgency: string;
}

export const flow = new FlowProducer({ connection });

export async function createAidFlow(data: AidRequest) {
  return flow.add({
    name: "aid-flow",
    queueName: "aid_request",
    data,
    children: [
      {
        name: "approval",
        queueName: "aid_approval",
        data,
        children: [
          {
            name: "distribute",
            queueName: "aid_distribution",
            data,
          },
        ],
      },
    ],
  });
}
