import { RichText } from "@payloadcms/richtext-lexical/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";

import { hasAltText, illustrationPath } from "@/cms/illustrations";
import { getRelatedReading } from "@/cms/pages";
import { PublishingGuide } from "@/components/publishing-guide";
import type { Page } from "@/payload-types";

const RelatedReading = async ({ page }: { page: Page }) => {
  const related = await getRelatedReading(page);

  if (!related) {
    return null;
  }

  return (
    <ViewTransition default="none" enter="slide-up">
      <aside className="mb-8 border-t pt-6">
        <p className="eyebrow">Related reading</p>
        <Link
          className="text-link"
          transitionTypes={["reading"]}
          href={`/pages/${related.slug}`}
        >
          {related.title} <ArrowUpRight aria-hidden="true" size={18} />
        </Link>
      </aside>
    </ViewTransition>
  );
};

export const PageArticle = ({
  page,
  preview = false,
}: {
  page: Page;
  preview?: boolean;
}) => {
  const image = illustrationPath(page.illustration);
  const alt = page.illustrationAlt;

  return (
    <article className="site-width article-page">
      {preview && <p className="article-context">Private editorial preview</p>}
      {page.isFixture && <p className="article-context">Development fixture</p>}
      <h1>{page.title}</h1>
      <p className="lede">{page.summary}</p>
      {image !== null && hasAltText(alt) && (
        <div className="story-image">
          <Image
            src={image}
            fill
            alt={alt.trim()}
            sizes="(max-width: 960px) 90vw, 860px"
          />
        </div>
      )}
      <RichText className="rich-text" data={page.body} />
      {page.slug === "about" && (
        <nav aria-label="Our work" className="article-links">
          <Link transitionTypes={["reading"]} href="/discover/team">
            Meet the guides
          </Link>
          <Link transitionTypes={["reading"]} href="/discover/community">
            Community work
          </Link>
          <Link transitionTypes={["reading"]} href="/discover/partnerships">
            Travel partnerships
          </Link>
        </nav>
      )}
      {page.slug === "travel-guide" && (
        <nav aria-label="More planning" className="article-links">
          <Link transitionTypes={["reading"]} href="/discover/planning-notes">
            Custom trips and stays
          </Link>
          <Link transitionTypes={["reading"]} href="/discover/beyond-nepal">
            Beyond Nepal
          </Link>
        </nav>
      )}
      {Number.isSafeInteger(page.relatedReading) && (
        <Suspense
          fallback={
            <ViewTransition default="none" exit="slide-down">
              <p className="reading-pending">Loading related reading…</p>
            </ViewTransition>
          }
        >
          <RelatedReading page={page} />
        </Suspense>
      )}
      {page.isFixture ? (
        <PublishingGuide />
      ) : (
        <Link className="cta" transitionTypes={["nav-forward"]} href="/plan">
          Plan a trip <ArrowUpRight size={18} />
        </Link>
      )}
    </article>
  );
};
