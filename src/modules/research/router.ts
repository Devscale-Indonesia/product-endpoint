import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { ResearchRequestSchema } from "./schema.js";
import { aiResearchQueue } from "../../utils/queue.js";

export const researchRouter = new Hono().post(
  "/",
  zValidator("json", ResearchRequestSchema),
  async (c) => {
    const body = c.req.valid("json");

    console.log(process.env.OPENAI_API_KEY);

    await aiResearchQueue.add("research", { data: body });

    return c.json({ message: "Processing your request" });
  },
);
