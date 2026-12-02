import type { ChatMessages } from "@openrouter/sdk/models";
import * as cli from "./cli.ts";
import * as llm from "./llm.ts";

const messages: ChatMessages[] = [];

while (true) {
  const userMessage = await cli.ask();
  messages.push({ role: "user", content: userMessage });

  const modelResponse = await llm.complete(messages);
  messages.push({ role: "assistant", content: modelResponse });

  await cli.reply(modelResponse);
}
