import { RichText } from "@payloadcms/richtext-lexical/react";

import { PublishingGuide } from "@/components/publishing-guide";
import type { Page } from "@/payload-types";

export const PageArticle = ({
  page,
  preview = false,
}: {
  page: Page;
  preview?: boolean;
}) => (
  <article className="site-width article-page">
    {preview && <p className="article-context">Private editorial preview</p>}
    {page.isFixture && <p className="article-context">Development fixture</p>}
    <h1>{page.title}</h1>
    <p className="lede">{page.summary}</p>
    <RichText className="rich-text" data={page.body} />
    {page.isFixture && <PublishingGuide />}
  </article>
);
