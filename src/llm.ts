import { OpenRouter } from "@openrouter/sdk";
import type { ChatFunctionToolFunction, ChatMessages } from "@openrouter/sdk/models";

const client = new OpenRouter();
const model = process.env.OPENROUTER_MODEL ?? "openai/gpt-6-luna";

export async function complete(messages: ChatMessages[], tools: ChatFunctionToolFunction[]) {
  const response = await client.chat.send({ chatRequest: { model, messages, tools } });

  return response.choices[0].message;
}
