import type { ChatToolCall } from "@openrouter/sdk/models";
import * as cli from "../cli.ts";
import * as readFile from "./read-file.ts";

export const schemas = [readFile.schema];

export async function run(call: ChatToolCall) {
  cli.using(describe(call));

  return readFile.run(JSON.parse(call.function.arguments)).catch(String);
}

export function describe(call: ChatToolCall) {
  return `${call.function.name}(${Object.values(JSON.parse(call.function.arguments)).join(", ")})`;
}
