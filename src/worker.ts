import { Worker } from "bullmq";
import { AIRESEARCH_QUEUE_NAME, connection } from "./utils/queue-config.js";
import { generatePerspective } from "./modules/research/services.js";
import "dotenv/config";
import { prisma } from "./utils/prisma.js";

export const worker = new Worker(
  AIRESEARCH_QUEUE_NAME,
  async (job) => {
    const context = `
        Job Title: ${job.data.jobTitle}
        Level: ${job.data.level}
        Industry: ${job.data.industry}
        Additional Info: ${job.data.additionalInfo}
        `;
    console.log(context);
    const response = await generatePerspective(context);
    console.log(response);
    console.log("job completed");
    await prisma.research.update({
      where: {
        id: job.data.id,
      },
      data: {
        isDone: true,
      },
    });
  },
  {
    connection,
  },
);
