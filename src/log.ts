import { appendFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const FOLDER = path.join(import.meta.dirname, "..", "logs");
const FILE = path.join(FOLDER, `session-${new Date().toISOString().replaceAll(":", "-")}.log`);

mkdirSync(FOLDER, { recursive: true });

// Only headlines start at column zero, so grep finds them and an editor folds the details.
export function write(headline: string, details: unknown) {
  const oneLine = headline.replaceAll("\n", "\\n");
  const text = typeof details === "string" ? details : JSON.stringify(details, null, 2);
  appendFileSync(FILE, `[${new Date().toISOString()}] ${oneLine}\n  ${text.replaceAll("\n", "\n  ")}\n`);
}
