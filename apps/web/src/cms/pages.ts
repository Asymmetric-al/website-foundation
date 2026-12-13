import { getPayload } from "payload";

import type { Page } from "../payload-types";
import config from "../payload.config";
import { isPageSlug } from "./page-slug";

export const getPublicPage = async (slug: string): Promise<Page | null> => {
  if (!isPageSlug(slug)) {
    return null;
  }

  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    limit: 1,
    overrideAccess: false,
    where: { slug: { equals: slug }, _status: { equals: "published" } },
  });

  return docs[0] ?? null;
};

export const getPreviewPage = async (
  slug: string,
  headers: Headers
): Promise<Page | null> => {
  if (!isPageSlug(slug)) {
    return null;
  }

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers });

  if (user?.collection !== "users") {
    return null;
  }

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: true,
    limit: 1,
    overrideAccess: false,
    user,
    where: { slug: { equals: slug } },
  });

  return docs[0] ?? null;
};

export const getRelatedReading = async ({ id, relatedReading }: Page) => {
  // Never trust a populated preview relationship or forward the editor session.
  if (!Number.isSafeInteger(relatedReading) || relatedReading === id) {
    return null;
  }

  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    limit: 1,
    overrideAccess: false,
    select: { slug: true, title: true },
    where: {
      id: { equals: relatedReading },
      _status: { equals: "published" },
      isFixture: { equals: false },
    },
  });

  const page = docs.at(0);

  return page && isPageSlug(page.slug) && page.title.trim() ? page : null;
};

export const listPublicPages = async (): Promise<
  Pick<Page, "isFixture" | "slug">[]
> => {
  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "pages",
    depth: 0,
    draft: false,
    overrideAccess: false,
    pagination: false,
    select: { isFixture: true, slug: true },
    sort: "slug",
    where: { _status: { equals: "published" }, isFixture: { equals: false } },
  });

  return docs;
};
