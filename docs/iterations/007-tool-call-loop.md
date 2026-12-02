# Tool call loop

Let the agent keep running tools until it can answer.

## Key concept

To fulfill a prompt, the model might need to run a tool, examine the tool output, and then run another tool. It may need to do this multiple times before it can answer.

## Requirements

- Run it with `npm start`.
- Build on 006.
- Keep the stateful loop.
- Keep the `read_file` tool.
- Handle every tool call in each assistant tool-call response.
- Return tool results to the model.
- If the model asks for more tools, run the next batch.
- Stop when the model returns a final answer.
- Print one trace per tool call.
- Limit each user prompt to 25 tool-call rounds.
- After the 25th round, make one final request that cannot call tools, and print its text.
- Log the tool choice in each request's headline, so the final request shows up as `tool choice: none`.

## Where the code goes

| File | Change |
|---|---|
| `src/index.ts` | Repeat the batch while the model asks for tools, up to 25 rounds. |
| `src/llm.ts` | `complete` takes the tool choice, sends it and logs it. |

## Example

Run `npm start`, then try:

```text
You: Read package.json, then read the entry point named by its main, bin, or start script. Summarize both files.
Tool: read_file(package.json)
Tool: read_file(src/index.ts)
Assistant: package.json defines the project and start script. src/index.ts contains the agent's prompt loop.
```

The second tool call may happen only after the model has seen `package.json`.

## Pressure test

Run `npm start`, then try:

```text
You: Make the Assistant: label in src/cli.ts blue.
```

The agent reads the file and describes the change, but the only tool is `read_file`, so it has to ask you to make the edit yourself. It understands your code but cannot change it. This explains why the next iteration adds an editing tool.
