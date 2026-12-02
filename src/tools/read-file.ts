import { readFile } from "node:fs/promises";
import type { ChatFunctionToolFunction } from "@openrouter/sdk/models";
import * as project from "./project.ts";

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
  return readFile(project.insideProject(args.path), "utf8");
}
