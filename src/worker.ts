import { Worker } from "bullmq";
import { AIRESEARCH_QUEUE_NAME, connection } from "./utils/queue-config.js";
import { generatePerspective } from "./modules/research/services.js";
import "dotenv/config";

export const worker = new Worker(
  AIRESEARCH_QUEUE_NAME,
  async (job) => {
    console.log(job.id);
    console.log(job.data);

    const context = `
        Job Title: ${job.data.jobTitle}
        Level: ${job.data.level}
        Industry: ${job.data.industry}
        Additional Info: ${job.data.additionalInfo}
        `;

    const response = await generatePerspective(context);
    console.log(response);

    console.log("job completed");
  },
  {
    connection,
  },
);
