import type { ChatFunctionToolFunction } from "@openrouter/sdk/models";
import * as skills from "../skills.ts";

export const schema: ChatFunctionToolFunction = {
  type: "function",
  function: {
    name: "skill",
    description: "Load the instructions of a skill before doing a task it describes.",
    parameters: {
      type: "object",
      properties: { name: { type: "string", description: "Name of the skill" } },
      required: ["name"],
    },
  },
};

export async function run(args: { name: string }) {
  const skill = skills.all.get(args.name);
  if (!skill) throw new Error(`there is no skill called ${args.name}.`);

  return skill.text;
}
