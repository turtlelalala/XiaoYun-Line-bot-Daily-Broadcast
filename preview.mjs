import { dateInTaipei, shift } from "./core/src/calendar.mjs";
import { digest } from "./core/src/digest.mjs";

// A full day makes the preview meaningful even if CI runs late at night.
const date = shift(dateInTaipei(), 1);
const [message] = await digest(date, { WEATHER_ONLY: true });
if (message?.type !== "flex" || message.contents.type !== "bubble" || !message.altText)
  throw Error("No weather preview available");
console.log(message.altText);
