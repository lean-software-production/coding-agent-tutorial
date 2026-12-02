import { readFile } from "node:fs/promises";
import path from "node:path";
import type { ChatFunctionToolFunction } from "@openrouter/sdk/models";

export const schema: ChatFunctionToolFunction = {
  type: "function",
  function: {
    name: "read_file",
    description: "Read a text file in this project.",
    parameters: {
      type: "object",
      properties: { path: { type: "string", description: "Path relative to the project root" } },
      required: ["path"],
    },
  },
};

export async function run(args: { path: string }) {
  const file = path.resolve(args.path);
  if (!file.startsWith(process.cwd() + path.sep)) throw new Error(`${args.path} is outside this project.`);

  return readFile(file, "utf8");
}
