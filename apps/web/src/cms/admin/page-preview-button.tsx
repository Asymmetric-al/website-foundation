"use client";

import { Button, useDocumentInfo } from "@payloadcms/ui";

import { getPagePreviewPath } from "../page-slug";

export const PagePreviewButton = () => {
  const { data, id } = useDocumentInfo();
  const destination = getPagePreviewPath(data?.slug);

  if (id === undefined || id === null || destination === null) {
    return null;
  }

  return (
    <Button buttonStyle="secondary" el="anchor" newTab url={destination}>
      Preview
    </Button>
  );
};
