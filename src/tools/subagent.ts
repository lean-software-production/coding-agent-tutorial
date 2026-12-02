import type { ChatFunctionToolFunction } from "@openrouter/sdk/models";
import * as agent from "../agent.ts";
import * as prompt from "../prompt.ts";
import * as tools from "./index.ts";

export const schema: ChatFunctionToolFunction = {
  type: "function",
  function: {
    name: "subagent",
    description: "Give a task to a fresh agent that cannot see this conversation, and get back its final answer.",
    parameters: {
      type: "object",
      properties: { task: { type: "string", description: "Everything the agent needs to know" } },
      required: ["task"],
    },
  },
};

export function run(args: { task: string }) {
  return agent.runTask(args.task, [prompt.system], tools.schemas.filter((tool) => tool !== schema));
}
