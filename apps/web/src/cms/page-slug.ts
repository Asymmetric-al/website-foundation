const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

export const isPageSlug = (value: unknown): value is string =>
  typeof value === "string" && value.length <= 100 && slugPattern.test(value);

// Payload's editor data can contain any field type before validation.
// oxlint-disable-next-line anti-slop/no-unknown-parameters
export const getPagePreviewPath = (slug: unknown): string | null =>
  isPageSlug(slug) ? `/preview/${slug}` : null;
