import { AdaptiveCards } from "@microsoft/teamsfx";
import { TurnContext } from "botbuilder";
import * as helloWorldCard from "../adaptiveCards/helloworldCommandResponse.json";

export class HelloWorldCommandHandler {
  triggerPatterns = "helloWorld";

  async handleCommandReceived(context: TurnContext) {
    const card = AdaptiveCards.declare(helloWorldCard).render();
    await context.sendActivity({ attachments: [card] });
  }
}
