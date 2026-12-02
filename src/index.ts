import type { ChatMessages } from "@openrouter/sdk/models";
import * as cli from "./cli.ts";
import * as llm from "./llm.ts";
import * as tools from "./tools/index.ts";

const messages: ChatMessages[] = [];

while (true) {
  const userMessage = await cli.ask();
  messages.push({ role: "user", content: userMessage });

  let modelResponse = await llm.complete(messages, tools.schemas);
  if (modelResponse.toolCalls?.length) {
    messages.push(modelResponse);
    for (const call of modelResponse.toolCalls) {
      messages.push({ role: "tool", toolCallId: call.id, content: await tools.run(call) });
    }
    modelResponse = await llm.complete(messages, tools.schemas);
  }

  const answer = String(modelResponse.content || "The model replied with nothing. It may want another tool, but gets one batch per prompt.");
  messages.push({ role: "assistant", content: answer });

  await cli.reply(answer);
}
