import { RichText } from "@payloadcms/richtext-lexical/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
    {(page.slug === "about" || page.slug === "travel-guide") && (
      <div className="story-image">
        <Image
          src={
            page.slug === "about"
              ? "/images/boudha.webp"
              : "/images/langtang.webp"
          }
          fill
          alt=""
          sizes="(max-width: 960px) 90vw, 860px"
        />
      </div>
    )}
    <RichText className="rich-text" data={page.body} />
    {page.isFixture ? (
      <PublishingGuide />
    ) : (
      <Link className="cta" href="/plan">
        Plan a trip <ArrowUpRight size={18} />
      </Link>
    )}
  </article>
);
