const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

export const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value !== "";

export const isPageSlug = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 100 && slugPattern.test(value);

// Payload's slugify hook receives unvalidated input from field or title values.
// oxlint-disable-next-line anti-slop/no-unknown-parameters
export const slugifyPageSlug = (value: unknown): string => {
  if (!isNonEmptyString(value)) {
    return "";
  }

  return value
    .normalize("NFKD")
    .replaceAll(/[\u0300-\u036F]/gu, "")
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/gu, "-")
    .replaceAll(/^-+|-+$/gu, "")
    .slice(0, 100)
    .replaceAll(/-+$/gu, "");
};

// Payload's editor data can contain any field type before validation.
// oxlint-disable-next-line anti-slop/no-unknown-parameters
export const getPagePreviewPath = (slug: unknown): string | null =>
  isPageSlug(slug) ? `/preview/${slug}` : null;
