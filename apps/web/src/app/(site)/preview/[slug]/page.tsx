import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { getPreviewPage } from "@/cms/pages";
import { PageArticle } from "@/components/page-article";
import { noIndexMetadata } from "@/lib/page-metadata";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private editorial preview",
  robots: noIndexMetadata,
};

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPreviewPage(slug, await headers());

  if (!page) {
    notFound();
  }

  return <PageArticle page={page} preview />;
}
