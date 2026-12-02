import { glob, readFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { parse } from "yaml";
import * as cli from "./cli.ts";

export type Skill = { name: string; description: string; text: string };

export const all = await load();

async function load() {
  const found = new Map<string, Skill>();
  for (const skill of await skillsIn(homedir())) found.set(skill.name, skill);
  for (const skill of await skillsIn(process.cwd())) {
    if (found.has(skill.name)) cli.note(`Project skill ${skill.name} replaces your personal one.`);
    found.set(skill.name, skill);
  }
  cli.note(`Skills: ${found.size}`);

  return found;
}

async function skillsIn(folder: string) {
  const found: Skill[] = [];
  for await (const file of glob(path.join(folder, ".agents/skills/*/SKILL.md"))) {
    try {
      found.push(parseSkill(await readFile(file, "utf8")));
    } catch {
      cli.note(`Skipped ${file}: it needs frontmatter with a name and a description.`);
    }
  }

  return found;
}

function parseSkill(text: string): Skill {
  const frontmatter = text.split(/^---$/m)[1];
  const { name, description } = parse(frontmatter);
  if (!name || !description) throw new Error("incomplete frontmatter");

  return { name, description, text };
}
