import type { ChatMessages } from "@openrouter/sdk/models";
import * as cli from "./cli.ts";
import * as llm from "./llm.ts";
import * as prompt from "./prompt.ts";
import * as tools from "./tools/index.ts";

const MAX_ROUNDS = 25;

const messages: ChatMessages[] = [prompt.system];

while (true) {
  const userMessage = await cli.ask();
  messages.push({ role: "user", content: userMessage });

  let modelResponse = await llm.complete(messages, tools.schemas);
  for (let round = 1; modelResponse.toolCalls?.length && round <= MAX_ROUNDS; round++) {
    messages.push(modelResponse);
    for (const call of modelResponse.toolCalls) {
      messages.push({ role: "tool", toolCallId: call.id, content: await tools.run(call) });
    }
    modelResponse = await llm.complete(messages, tools.schemas, round < MAX_ROUNDS ? "auto" : "none");
  }

  const answer = String(modelResponse.content || "The model replied with nothing.");
  messages.push({ role: "assistant", content: answer });

  await cli.reply(answer);
}
