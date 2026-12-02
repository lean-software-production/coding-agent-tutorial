import * as cli from "./cli.ts";
import * as llm from "./llm.ts";

const userMessage = await cli.ask();

cli.reply(await llm.complete(userMessage));
