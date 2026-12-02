import assert from "node:assert/strict";
import { test } from "node:test";

import { runAgent } from "./support/agent.ts";
import { calls, fails, says, tool } from "./support/model-script.ts";
import { sessionLog } from "./support/session-log.ts";

test("005 logs each request, response and tool result as a headline with its details", async (t) => {
  const agent = await runAgent(t, {
    files: { "notes.txt": "buy milk" },
    replies: [calls(tool("read_file", { path: "notes.txt" })), says("Milk.")],
    prompts: ["What do I need?"],
  });
  const log = await sessionLog(agent.project);

  assert.match(log, /^\[\d{4}-\d\d-\d\dT[\d:.]+Z\] \[llm\] request 1: \d+ messages, tools: [^\n]*read_file[^\n]*\n {2}\[/m);
  assert.match(log, /^ {2,}"content": "What do I need\?"/m);
  assert.match(log, /\] \[llm\] response 1 after \d+ms: tool_calls: read_file\(notes\.txt\), 1234 prompt tokens\n {2}\{/);
  assert.match(log, /\] \[tool\] read_file\(notes\.txt\) after \d+ms: 8 chars\n {2}buy milk\n/);
  assert.match(log, /\] \[llm\] request 2: \d+ messages[^\n]*\n(?: {2}[^\n]*\n)*? {2,}"role": "tool"/);
  assert.match(log, /\] \[llm\] response 2 after \d+ms: assistant text: 5 chars, 1234 prompt tokens\n(?: {2}[^\n]*\n)*? {2,}"content": "Milk\."/);
  assert.match(log, /^ {2,}"promptTokens": 1234/m);
});

test("005 keeps each headline on one line", async (t) => {
  const agent = await runAgent(t, {
    replies: [calls(tool("read_file", { path: "no\n[llm] such.txt" })), says("No such file.")],
    prompts: ["Read it."],
  });
  const headlines = (await sessionLog(agent.project)).split("\n").filter((line) => line && !line.startsWith("  "));

  assert.ok(headlines.every((line) => /^\[\d{4}-\d\d-\d\dT[\d:.]+Z\] \[(llm|tool)\] /.test(line)), headlines.join("\n"));
});

test("005 logs an empty reply", async (t) => {
  const agent = await runAgent(t, { replies: [says("")], prompts: ["Hello?"] });

  assert.match(await sessionLog(agent.project), /\[llm\] response 1 after \d+ms: empty, 1234 prompt tokens$/m);
});

test("005 logs a failed model request with its details and stops", async (t) => {
  const agent = await runAgent(t, { replies: [fails(402, "out of credit")], prompts: ["Hello?"] });
  const log = await sessionLog(agent.project);

  assert.match(log, /\[llm\] request 1 failed after \d+ms: .*out of credit/);
  assert.match(log, /^ {2,}"statusCode": 402/m);
  assert.match(log, /^ {2,}"stack": "/m);
  assert.notEqual(agent.exitCode, 0);
});
