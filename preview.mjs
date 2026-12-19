import { dateInTaipei } from "./core/src/calendar.mjs";
import { digest } from "./core/src/digest.mjs";

const [message] = await digest(dateInTaipei());
if (!message.text || !message.quickReply?.items?.length) throw Error("Missing preview");
console.log(message.text);
