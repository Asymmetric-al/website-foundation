"use client";

import { Button, useDocumentInfo, useLocale } from "@payloadcms/ui";

import { getPagePreviewPath } from "../page-slug";

export const PagePreviewButton = () => {
  const { data, id } = useDocumentInfo();
  const locale = useLocale();
  const destination = getPagePreviewPath(data?.slug, locale?.code);

  if (id === undefined || id === null || destination === null) {
    return null;
  }

  return (
    <Button buttonStyle="secondary" el="anchor" newTab url={destination}>
      Preview
    </Button>
  );
};
