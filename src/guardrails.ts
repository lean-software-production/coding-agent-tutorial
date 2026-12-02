import { readFile } from "node:fs/promises";
import path from "node:path";
import * as cli from "./cli.ts";

const SETTINGS_FILE = path.join(import.meta.dirname, "..", "settings.json");

const RULES = [
  { name: "delete", pattern: /\brm\b/ },
  { name: "force-push", pattern: /\bgit push\b.*(--force|-f\b)/ },
  { name: "secrets", pattern: /\.env\b/ },
  { name: "settings", pattern: /settings\.json/ },
];

const settings: Record<string, string> = JSON.parse(await readFile(SETTINGS_FILE, "utf8").catch(() => "{}"));

export async function refusal(call: string, args: Record<string, string>) {
  for (const rule of RULES.filter(({ pattern }) => pattern.test(`${args.command} ${args.path}`))) {
    if (!(await allowed(call, rule.name))) return `Blocked: ${rule.name} was not allowed.`;
  }
}

async function allowed(call: string, rule: string) {
  const choice = settings[rule] ?? "ask";
  if (choice === "ask") return cli.allows(call, rule);

  return choice === "allow";
}
