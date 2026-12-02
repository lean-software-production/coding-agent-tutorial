import { readFile } from "node:fs/promises";
import type { ChatMessages } from "@openrouter/sdk/models";

const WORKING_HABITS = `Read a file before you change it.
After you change anything, run the check and read what it printed.
A failing check is the only thing you work on until it passes.
Never say a job is done unless a command you ran says so.`;

const projectInstructions = await readFile("AGENTS.md", "utf8").catch(() => "");

export const system: ChatMessages = { role: "system", content: `${WORKING_HABITS}\n\n${projectInstructions}` };
