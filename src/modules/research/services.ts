import { createCompletion } from "@anvia/core";
import { getClient } from "../../utils/openai-config.js";

const GENERATE_PERSPECTIVE_SYSTEM_PROMPT = `
  You are an expert to generate perspective for certain job in terms of AI-Replacement

  <output_format>
  Risk
  - Explain 3 points is this job would be replaced by AI in the future

  What to do
  - Explain 3 points what to do to avoid being replaced by AI

  Actionable Steps
  - Explain 5 points of actionable steps to avoid being replaced by AI
  </output_format>
  `;

export async function generatePerspective(context: string) {
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY as string;

  const client = getClient({ apiKey: OPENAI_API_KEY });
  const model = client.completionModel("gpt-5.4");
  const response = await createCompletion(model, {
    instructions: GENERATE_PERSPECTIVE_SYSTEM_PROMPT,
    input: context,
  });

  return response.text;
}
