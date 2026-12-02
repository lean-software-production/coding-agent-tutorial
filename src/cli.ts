import chalk from "chalk";
import { input } from "@inquirer/prompts";

export function ask() {
  return input({ message: chalk.cyan("You:") });
}

export function reply(text: string) {
  console.log(chalk.green(`Assistant: ${text}`));
}
