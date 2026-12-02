import chalk from "chalk";
import { confirm, input } from "@inquirer/prompts";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";

marked.use(markedTerminal());

export function ask() {
  return input({ message: chalk.cyan("You:") }).catch(() => process.exit());
}

export async function reply(text: string) {
  console.log(chalk.green("Assistant:"));
  console.log(await marked.parse(text));
  console.log(chalk.dim("─".repeat(40)));
}

export function using(tool: string) {
  console.log(chalk.yellow(`Tool: ${tool}`));
}

export function allows(tool: string, rule: string) {
  return confirm({ message: `Allow ${tool}? (${rule})`, default: false }).catch(() => false);
}

export function note(text: string) {
  console.log(text);
}
