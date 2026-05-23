import panicKeywords
from "../ai/panicKeywords";

/* CHECK PANIC */

export function detectPanic(text) {

  const lowerText =
    text.toLowerCase();

  return panicKeywords.some(

    (keyword) =>

      lowerText.includes(keyword)

  );

}