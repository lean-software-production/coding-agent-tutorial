import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import path from "node:path";

import type { Folder } from "./sandbox.ts";

// Each test runs one session, so its logs folder holds exactly one session log.
export async function sessionLog(folder: Folder): Promise<string> {
  const files = await readdir(path.join(folder.root, "logs"));
  assert.equal(files.length, 1, `expected one session log, found: ${files.join(", ")}`);
  assert.match(files[0], /^session-.+\.log$/);

  return folder.read(path.join("logs", files[0]));
}
