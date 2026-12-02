import { OpenRouter } from "@openrouter/sdk";

const client = new OpenRouter();
const model = process.env.OPENROUTER_MODEL ?? "openai/gpt-6-luna";

export async function complete(userMessage: string) {
  const response = await client.chat.send({
    chatRequest: { model, messages: [{ role: "user", content: userMessage }] },
  });

  return String(response.choices[0].message.content);
}
