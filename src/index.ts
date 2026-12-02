import * as cli from "./cli.ts";
import * as llm from "./llm.ts";

while (true) {
  const userMessage = await cli.ask();
  const modelResponse = await llm.complete(userMessage);

  await cli.reply(modelResponse);
}
