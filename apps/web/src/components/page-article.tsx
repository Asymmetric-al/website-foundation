import {
  BlockquoteJSXConverter,
  HeadingJSXConverter,
  HorizontalRuleJSXConverter,
  LinebreakJSXConverter,
  ListJSXConverter,
  ParagraphJSXConverter,
  RichText,
  TabJSXConverter,
  TextJSXConverter,
} from "@payloadcms/richtext-lexical/react";
import type { JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { ArrowUpRight, FileDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, ViewTransition } from "react";

import { hasAltText, illustrationPath } from "@/cms/illustrations";
import { getRelatedReading } from "@/cms/pages";
import { isSafeLinkUrl } from "@/cms/safe-url";
import { PublishingGuide } from "@/components/publishing-guide";
import type { Page } from "@/payload-types";

const isInternalAppLink = (href: string, newTab: boolean | undefined) =>
  newTab !== true &&
  href.startsWith("/") &&
  !href.startsWith("//") &&
  !href.startsWith("/\\") &&
  !href.toLowerCase().endsWith(".pdf");

const safeRichTextConverters: JSXConvertersFunction = () => ({
  ...ParagraphJSXConverter,
  ...TextJSXConverter,
  ...LinebreakJSXConverter,
  ...BlockquoteJSXConverter,
  ...HeadingJSXConverter,
  ...HorizontalRuleJSXConverter,
  ...ListJSXConverter,
  ...TabJSXConverter,
  autolink: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    const rawHref = node.fields.url;

    if (!isSafeLinkUrl(rawHref)) {
      return <span>{children}</span>;
    }

    const href = rawHref.trim();

    if (isInternalAppLink(href, node.fields.newTab)) {
      return (
        <Link href={href} prefetch={false}>
          {children}
        </Link>
      );
    }

    const rel = node.fields.newTab ? "noopener noreferrer" : undefined;
    const target = node.fields.newTab ? "_blank" : undefined;

    return (
      <a href={href} rel={rel} target={target}>
        {children}
      </a>
    );
  },
  link: ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children });
    const rawHref = node.fields.url;

    if (!isSafeLinkUrl(rawHref)) {
      return <span>{children}</span>;
    }

    const href = rawHref.trim();

    if (isInternalAppLink(href, node.fields.newTab)) {
      return (
        <Link href={href} prefetch={false}>
          {children}
        </Link>
      );
    }

    const rel = node.fields.newTab ? "noopener noreferrer" : undefined;
    const target = node.fields.newTab ? "_blank" : undefined;

    return (
      <a href={href} rel={rel} target={target}>
        {children}
      </a>
    );
  },
  upload: () => null,
  unknown: () => null,
});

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
            preload
            fetchPriority="high"
            alt={alt.trim()}
            sizes="(max-width: 960px) 90vw, 860px"
          />
        </div>
      )}
      <RichText
        className="rich-text"
        converters={safeRichTextConverters}
        data={page.body}
      />
      {page.slug === "about" && (
        <nav aria-label="Our work" className="article-links">
          <Link transitionTypes={["reading"]} href="/discover/team">
            Meet the guides
          </Link>
          <Link transitionTypes={["reading"]} href="/credentials">
            Credentials &amp; licences
          </Link>
          <Link transitionTypes={["reading"]} href="/policies">
            Pricing &amp; policies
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
          <Link transitionTypes={["reading"]} href="/policies">
            Pricing, booking &amp; safety policies
          </Link>
          <Link transitionTypes={["reading"]} href="/credentials">
            Credentials &amp; licences
          </Link>
          <Link transitionTypes={["reading"]} href="/discover/planning-notes">
            Custom trips and stays
          </Link>
          <Link transitionTypes={["reading"]} href="/discover/beyond-nepal">
            Beyond Nepal
          </Link>
          <a href="/planning-brief.pdf" download>
            <FileDown size={17} /> Group planning sheet (PDF)
          </a>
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
        <Link
          className="cta cta-accent"
          transitionTypes={["nav-forward"]}
          href="/plan"
        >
          Plan a trip <ArrowUpRight size={18} />
        </Link>
      )}
    </article>
  );
};
