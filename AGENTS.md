# Agent instructions

## Coding style for this workshop

This project is a learning exercise, not production software. Keep the code as small and clear as possible so the agent mechanics are easy to see. Make it exemplary: readers should learn good habits from it, not just the agent mechanics.

Follow Kent Beck's rules of simple design, in order:

- Passes the tests.
- Reveals intention.
- Contains no duplication.
- Uses the fewest elements.

- Prefer the simplest implementation that demonstrates the concept.
- Avoid defensive coding unless the spec explicitly asks for it.
- Add error handling only when it teaches something or is needed for the current iteration.
- When the program hits a limitation, say so in plain language. Silence or blank output leaves the learner debugging the tutorial instead of learning from it.
- Do not add abstractions, validation, retries, configuration, or edge-case handling just because production code would need them.
- Optimize for readable tutorial code over robustness.
- End relative imports in `.ts`, as in `./skills.ts`. Node runs the source directly, so `./skills.js` builds but crashes.

## Where the code goes

The agent is modular from the first iteration. Each module has one job, and a reader can find any behaviour by its file name. `src/index.ts` stays a short prompt loop that reads like a summary of the agent: ask, run, reply. If it starts to hold the details of a tool, the model call or the terminal, move them out.

| Module | Its job | Arrives in |
|---|---|---|
| `src/index.ts` | The prompt loop. From 003 it also holds the conversation, and from 004 to 014 the loop that sends tool results back to the model. 015 moves that loop to `src/agent.ts`. The tools themselves never live here. | starter |
| `src/cli.ts` | Everything the human sees or types: the prompt, the reply, the tool trace, and the guardrail question. | starter |
| `src/llm.ts` | The OpenRouter client and the model request. | starter |
| `src/tools/index.ts` | The list of tools. It runs a call, traces it and returns its result. | 004 |
| `src/tools/<name>.ts` | One tool: its `schema` and its `run` function. | 004 onward |
| `src/tools/project.ts` | Keeps paths inside the project. Shared by the file tools. | 008 |
| `src/log.ts` | Writes the session log in `logs/`: a headline per event, with its details indented underneath. | 005 |
| `src/prompt.ts` | The system message. | 010 |
| `src/guardrails.ts` | The rules, the settings and the decision to run a call. | 012 |
| `src/skills.ts` | Finds and parses skills. | 014 |
| `src/agent.ts` | The tool-call loop as a function, so a subagent can run it too. | 015 |

- Each spec's `## Where the code goes` section lists the files that iteration creates or changes. Put the code there and nowhere else.
- Put new code in the module the table names. Create a module when its iteration arrives, not before.
- A new tool is a new file in `src/tools/`, added to the list in `src/tools/index.ts`.
- Import modules whole, as in `import * as cli from "./cli.ts"`, so every call says where it lives: `cli.reply(...)`, `llm.complete(...)`.

## Iteration workflows

- When the user says "implement it" or asks for guided automatic implementation, read and follow `.agents/implement-it.md`.
- When the user asks to "iterate fast" or to implement the next Todo spec iteration automatically, read and follow `.agents/iterate-fast.md`.
- When the user says "coach me", asks to "iterate coach", or wants to be coached through the next Todo spec iteration, read and follow `.agents/iterate-coach.md`.
  - Preflight: before coaching, run `bin/setup --check`. It checks for an authenticated coding harness, Node.js 24+, npm, git, installed dependencies, and a real `OPENROUTER_API_KEY` (in the environment or `.env`). If anything fails, relay the fix it suggests (for the API key, point to the "Don't have an API key yet?" section of `README.md`) and ask the user to sort it out before continuing.
- When the user asks only to "iterate" and does not specify fast, coach, or implement-it, ask which workflow they want.

## File editing workaround

The sandbox wrapper may fail before commands run with `bwrap: No permissions to create a new namespace`. The built-in patch writer can create a file in this state, but it cannot reliably read and update an existing file. When this happens, run `apply_patch` through an approved shell command outside the sandbox. This supports creating, updating, and deleting files while keeping all changes patch-based and reviewable.
