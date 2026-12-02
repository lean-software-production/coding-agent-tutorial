import { OpenRouter } from "@openrouter/sdk";
import type { ChatMessages } from "@openrouter/sdk/models";

const client = new OpenRouter();
const model = process.env.OPENROUTER_MODEL ?? "openai/gpt-6-luna";

export async function complete(messages: ChatMessages[]) {
  const response = await client.chat.send({ chatRequest: { model, messages } });

  return String(response.choices[0].message.content);
}
