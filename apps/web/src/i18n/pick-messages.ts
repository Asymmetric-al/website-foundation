import type { AbstractIntlMessages } from "next-intl";

export const pickMessages = (
  messages: AbstractIntlMessages,
  keys: readonly string[]
): AbstractIntlMessages => {
  const picked: AbstractIntlMessages = {};

  for (const key of keys) {
    if (key in messages) {
      picked[key] = messages[key];
    }
  }

  return picked;
};
