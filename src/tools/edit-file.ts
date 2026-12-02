import { readFile, writeFile } from "node:fs/promises";
import type { ChatFunctionToolFunction } from "@openrouter/sdk/models";
import * as project from "./project.ts";

export const schema: ChatFunctionToolFunction = {
  type: "function",
  function: {
    name: "edit_file",
    description: "Replace text in a file in this project. Read the file first.",
    parameters: {
      type: "object",
      properties: {
        path: { type: "string", description: "Path relative to the project root" },
        old_text: { type: "string", description: "Exact text to replace, found once in the file" },
        new_text: { type: "string", description: "Text to put in its place" },
      },
      required: ["path", "old_text", "new_text"],
    },
  },
};

export async function run(args: { path: string; old_text: string; new_text: string }) {
  const file = project.insideProject(args.path);
  const around = (await readFile(file, "utf8")).split(args.old_text);
  if (around.length !== 2) throw new Error(`old_text was found ${around.length - 1} times, and must be found once.`);

  await writeFile(file, around.join(args.new_text));
  return `Edited ${args.path}.`;
}
