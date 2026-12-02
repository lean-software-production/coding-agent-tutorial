import { OpenRouter } from "@openrouter/sdk";
import type { ChatAssistantMessage, ChatFunctionToolFunction, ChatMessages } from "@openrouter/sdk/models";
import type { OpenRouterError } from "@openrouter/sdk/models/errors";
import * as log from "./log.ts";
import * as tools from "./tools/index.ts";

const client = new OpenRouter();
const model = process.env.OPENROUTER_MODEL ?? "openai/gpt-6-luna";

const alreadyLogged = new WeakMap<ChatMessages[], number>();
let requests = 0;

export async function complete(messages: ChatMessages[], schemas: ChatFunctionToolFunction[], toolChoice: "auto" | "none" = "auto") {
  const number = ++requests;
  logRequest(number, messages, schemas, toolChoice);
  const startedAt = Date.now();
  const response = await client.chat
    .send({ chatRequest: { model, messages, tools: schemas, toolChoice } })
    .catch((error) => logFailure(number, Date.now() - startedAt, error));
  const reply = response.choices[0].message;
  const usage = `${response.usage?.promptTokens} prompt tokens`;
  log.write(`[llm] response ${number} after ${Date.now() - startedAt}ms: ${summarize(reply)}, ${usage}`, response);

  return reply;
}

function logRequest(number: number, messages: ChatMessages[], schemas: ChatFunctionToolFunction[], toolChoice: string) {
  const offered = `tools: ${schemas.map((tool) => tool.function.name).join(", ")}, tool choice: ${toolChoice}`;
  log.write(`[llm] request ${number}: ${messages.length} messages, ${offered}`, messages.slice(alreadyLogged.get(messages)));
  alreadyLogged.set(messages, messages.length);
}

// An Error's name, message and stack are not its own properties, so JSON.stringify would drop them.
function logFailure(number: number, milliseconds: number, error: Error & Partial<OpenRouterError>): never {
  const { name, message, statusCode, body, stack } = error;
  log.write(`[llm] request ${number} failed after ${milliseconds}ms: ${message}`, { name, message, statusCode, body, stack });
  throw error;
}

function summarize(reply: ChatAssistantMessage) {
  if (reply.toolCalls?.length) return `tool_calls: ${reply.toolCalls.map(tools.describe).join(", ")}`;
  if (reply.content) return `assistant text: ${reply.content.length} chars`;

  return "empty";
}
