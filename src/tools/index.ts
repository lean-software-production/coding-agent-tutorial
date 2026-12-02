import type { ChatToolCall } from "@openrouter/sdk/models";
import * as cli from "../cli.ts";
import * as log from "../log.ts";
import * as readFile from "./read-file.ts";

export const schemas = [readFile.schema];

export async function run(call: ChatToolCall) {
  cli.using(describe(call));
  const startedAt = Date.now();
  const result = await readFile.run(JSON.parse(call.function.arguments)).catch(String);
  log.write(`[tool] ${describe(call)} after ${Date.now() - startedAt}ms: ${result.length} chars`, result);

  return result;
}

export function describe(call: ChatToolCall) {
  return `${call.function.name}(${Object.values(JSON.parse(call.function.arguments)).join(", ")})`;
}
