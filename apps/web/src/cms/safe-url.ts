const allowedProtocols = new Set(["https:", "http:", "mailto:", "tel:"]);

const isString = (value: unknown): value is string => typeof value === "string";

// Payload's beforeValidate hook receives unvalidated input from the editor API.
// oxlint-disable-next-line anti-slop/no-unknown-parameters
export const trimLinkUrl = (value: unknown): string | undefined =>
  isString(value) ? value.trim() : undefined;

export const isSafeLinkUrl = (value: unknown): value is string => {
  if (typeof value !== "string") {
    return false;
  }

  const trimmed = value.trim();

  if (trimmed === "") {
    return false;
  }

  if (
    (trimmed.startsWith("/") &&
      !trimmed.startsWith("//") &&
      !trimmed.startsWith("/\\")) ||
    trimmed.startsWith("#")
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);

    return allowedProtocols.has(parsed.protocol);
  } catch {
    return false;
  }
};
