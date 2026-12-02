import type { ChatMessages } from "@openrouter/sdk/models";
import * as agent from "./agent.ts";
import * as cli from "./cli.ts";
import * as prompt from "./prompt.ts";
import * as tools from "./tools/index.ts";

const messages: ChatMessages[] = [prompt.system];

while (true) {
  const userMessage = await cli.ask();
  const answer = await agent.runTask(userMessage, messages, tools.schemas);

  await cli.reply(answer);
}
