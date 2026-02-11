import express from "express";
import type { Request, Response } from "express";
import { createAidFlow } from "../flows/aid.flow.ts";
import type { AidRequest } from "../queues/request.queue.ts";

const apiApp = express();
apiApp.use(express.json());

// POST /api/requests
apiApp.post("/requests", async (req: Request, res: Response) => {
  const { location, familySize, urgency } = req.body as AidRequest;

  if (!location || !familySize || !urgency) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const job = await createAidFlow({ location, familySize, urgency });

    return res.status(201).json({
      message: "Food aid request created successfully",
      jobId: job.job.id,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to create request" });
  }
});

export default apiApp;
