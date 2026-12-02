import type { ChatFunctionToolFunction, ChatMessages } from "@openrouter/sdk/models";
import * as llm from "./llm.ts";
import * as tools from "./tools/index.ts";

const MAX_ROUNDS = 25;

export async function runTask(task: string, messages: ChatMessages[], schemas: ChatFunctionToolFunction[]) {
  messages.push({ role: "user", content: task });

  let modelResponse = await llm.complete(messages, schemas);
  for (let round = 1; modelResponse.toolCalls?.length && round <= MAX_ROUNDS; round++) {
    messages.push(modelResponse);
    for (const call of modelResponse.toolCalls) {
      messages.push({ role: "tool", toolCallId: call.id, content: await tools.run(call) });
    }
    modelResponse = await llm.complete(messages, schemas, round < MAX_ROUNDS ? "auto" : "none");
  }

  const answer = String(modelResponse.content || "The model replied with nothing.");
  messages.push({ role: "assistant", content: answer });

  return answer;
}
