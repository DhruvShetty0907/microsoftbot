import { TurnContext } from "botbuilder";

export class GenericCommandHandler {
  triggerPatterns = ["helloWorld", "hi", "start"];

  async handleCommandReceived(context: TurnContext) {
    await context.sendActivity("👋 Hello! Try the **helloWorld** command to test your bot.");
  }
}
