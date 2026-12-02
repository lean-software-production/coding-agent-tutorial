import { OpenRouter } from "@openrouter/sdk";

const client = new OpenRouter();
const model = process.env.OPENROUTER_MODEL ?? "openai/gpt-6-luna";

export async function complete(userMessage: string) {
  return `TODO: call the model's API and respond to ${userMessage}`;
}
