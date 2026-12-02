import type { ChatFunctionToolFunction, ChatToolCall } from "@openrouter/sdk/models";
import * as cli from "../cli.ts";
import * as guardrails from "../guardrails.ts";
import * as log from "../log.ts";
import * as bash from "./bash.ts";
import * as editFile from "./edit-file.ts";
import * as readFile from "./read-file.ts";
import * as skill from "./skill.ts";
import * as subagent from "./subagent.ts";

type Tool = {
  schema: ChatFunctionToolFunction;
  run(args: Record<string, string>): Promise<string>;
};

const all: Tool[] = [readFile, editFile, bash, skill, subagent];

export const schemas = all.map((tool) => tool.schema);

export async function run(call: ChatToolCall) {
  cli.using(describe(call));
  const startedAt = Date.now();
  const result = await dispatch(call).catch(String);
  log.write(`[tool] ${describe(call)} after ${Date.now() - startedAt}ms: ${result.length} chars`, result);

  return result;
}

export function describe(call: ChatToolCall) {
  return `${call.function.name}(${Object.values(JSON.parse(call.function.arguments)).join(", ")})`;
}

async function dispatch(call: ChatToolCall) {
  const args = JSON.parse(call.function.arguments);
  const refusal = await guardrails.refusal(describe(call), args);
  if (refusal) return refusal;

  const tool = all.find(({ schema }) => schema.function.name === call.function.name);
  if (!tool) throw new Error(`there is no tool called ${call.function.name}.`);

  return tool.run(args);
}
