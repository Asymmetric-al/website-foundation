import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";

import { getPublicPage } from "@/cms/pages";
import { PageArticle } from "@/components/page-article";
import { PageTurn } from "@/components/page-turn";
import { getCanonicalPageUrl, getPageMetadata } from "@/lib/page-metadata";
import { canIndexSite } from "@/lib/site";

export const dynamic = "force-dynamic";

interface PublishedPageProps {
  params: Promise<{ slug: string }>;
}

const readPage = cache(async (slug: string) => {
  const page = await getPublicPage(slug);

  if (!page || (page.isFixture && canIndexSite())) {
    notFound();
  }

  return page;
});

export const generateMetadata = async (
  { params }: PublishedPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [{ slug }, { metadataBase }] = await Promise.all([params, parent]);

  return getPageMetadata(await readPage(slug), metadataBase !== null);
};

export default async function PublishedPage({ params }: PublishedPageProps) {
  const { slug } = await params;
  const page = await readPage(slug);
  const url = getCanonicalPageUrl(page);

  const schema =
    url === null
      ? null
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          url,
          name: page.title,
          description: page.summary,
        };

  return (
    <>
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema).replaceAll("<", "\\u003c")}
        </script>
      )}
      <PageTurn key={slug}>
        <PageArticle page={page} />
      </PageTurn>
    </>
  );
}
