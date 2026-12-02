# Observability

Write a log of each session, so we can see exactly what went to the model and what came back.

## Key concept

Tool calling can get complicated quickly. When the agent does something odd, the answer is in what it sent and what it got back, so the log keeps all of it: one short headline per event that you can scan or grep, with the full details indented underneath it.

## Requirements

- Run it with `npm start`.
- Build on 004.
- Give each session its own log file, `logs/session-<time it started>.log`, and keep the logs out of git.
- Each entry is a headline, starting with a timestamp in square brackets, then its details as indented JSON or text underneath. Only headlines start at column zero, so you can grep them and an editor can fold the details. Keep each headline on one line, even when a tool's arguments hold newlines. Use the log shape below.
- Number the model requests. Before each one, log the message count and the tool names, with the messages that are new since the conversation's last request as the details.
- After each response, log how long it took, one of `tool_calls`, `assistant text` or `empty`, and the prompt tokens it used. The details are the whole response.
- After each tool call, log its name and arguments, how long it took and the length of the result. The details are the result itself.
- If a model request fails, log how long it took and the error message, with the error's name, message, status code, body and stack as the details. Then let the error stop the program.

## Where the code goes

| File | Change |
|---|---|
| `src/log.ts` | New. Names the session's file and `write`s a headline with its details. |
| `src/llm.ts` | Logs each request, response and failure. |
| `src/tools/index.ts` | Logs each tool call and its result. |
| `.gitignore` | Add `logs`. |

## Example

Run `npm start`, then try:

```text
You: Read README.md and src/index.ts. Tell me the first line of each.
```

Then open the newest file in `logs/`. It should show every request, every response in full, each tool call with what it returned, and the final answer.

Example log shape, with most of the details cut:

```text
[2026-07-08T12:00:00.000Z] [llm] request 1: 1 messages, tools: read_file
  [
    {
      "role": "user",
      "content": "Read README.md and src/index.ts. Tell me the first line of each."
    }
  ]
[2026-07-08T12:00:01.000Z] [llm] response 1 after 1000ms: tool_calls: read_file(README.md), 512 prompt tokens
  {
    "choices": [
      ...
  }
[2026-07-08T12:00:01.100Z] [tool] read_file(README.md) after 2ms: 358 chars
  # Build your own coding agent
  ...
[2026-07-08T12:00:01.100Z] [llm] request 2: 3 messages, tools: read_file
  ...
[2026-07-08T12:00:02.000Z] [llm] response 2 after 900ms: assistant text: 124 chars, 640 prompt tokens
  ...
```

To see only the headlines, run `grep '^\[' logs/session-*.log`.

## Pressure test

Run `npm start`, then try:

```text
You: Read package.json and tsconfig.json. Tell me the package name and TypeScript target.
```

Look at the headlines in the session log. The model asked for both files, in one response or one after the other, but there is only one `[tool]` line. The agent dropped a call the model needed, and now you can see it. This explains why the next iteration runs a whole batch of tool calls.
