import { spawnSync } from "node:child_process";
import type { ChatFunctionToolFunction } from "@openrouter/sdk/models";

const MAX_OUTPUT = 8000;
const MAX_SECONDS = 30;

export const schema: ChatFunctionToolFunction = {
  type: "function",
  function: {
    name: "bash",
    description: "Run a command from the project root.",
    parameters: {
      type: "object",
      properties: { command: { type: "string", description: "Command to run with bash -c" } },
      required: ["command"],
    },
  },
};

export async function run(args: { command: string }) {
  const { stdout, stderr, status } = spawnSync("bash", ["-c", args.command], {
    encoding: "utf8",
    env: { ...process.env, OPENROUTER_API_KEY: undefined },
    timeout: MAX_SECONDS * 1000,
    maxBuffer: Infinity,
  });
  const output = stdout + stderr;
  const shown = output.length > MAX_OUTPUT ? `${output.slice(0, MAX_OUTPUT)}\n(cut off)` : output;
  const ending = status === null ? `Killed after ${MAX_SECONDS} seconds.` : `Exit code: ${status}`;

  return `${shown}\n${ending}`;
}
