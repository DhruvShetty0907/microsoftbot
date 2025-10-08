import { AdaptiveCards } from "@microsoft/teamsfx";
import { TurnContext } from "botbuilder";
import * as doStuffResponseCard from "../adaptiveCards/doStuffActionResponse.json";

export class DoStuffActionHandler {
  triggerVerb = "doStuff";

  public async handleActionInvoked(context: TurnContext, actionData: any) {
    console.log("DoStuff button clicked:", actionData);

    const card = AdaptiveCards.declare(doStuffResponseCard).render();
    await context.sendActivity({ attachments: [card] });

    return { status: 200 };
  }
}
