import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import { PageTurn } from "@/components/page-turn";
import { stories } from "@/lib/company";
import { routeMetadata } from "@/lib/page-metadata";
import { photoPath } from "@/lib/trips";

interface StoryProps {
  params: Promise<{ slug: string }>;
}

const getStory = async ({ params }: StoryProps) => {
  const { slug } = await params;

  return stories.find((item) => item.slug === slug) ?? notFound();
};

export const generateStaticParams = () => stories.map(({ slug }) => ({ slug }));

export const generateMetadata = async (
  props: StoryProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [story, { metadataBase }] = await Promise.all([
    getStory(props),
    parent,
  ]);

  return routeMetadata(
    `/discover/${story.slug}`,
    story.title,
    story.intro,
    metadataBase !== null
  );
};

const guidePortraits = [
  {
    src: "/images/guide-lead.webp",
    alt: "Experienced Nepali trekking leader in a dark quilted down jacket standing in a sunlit brick-and-timber courtyard in the Kathmandu Valley with misty foothill ridges behind",
    aspect: "portrait" as const,
  },
  {
    src: "/images/guide-mountain.webp",
    alt: "Nepali mountain guide in an olive-and-charcoal weather shell and daypack paused beside a dry-stacked stone trail wall overlooking terraced Himalayan hillsides and distant snow peaks",
    aspect: "landscape" as const,
  },
  {
    src: "/images/guide-instructor.webp",
    alt: "Nepali alpine guide in a dark slate softshell jacket with glacier sunglasses clipped to the strap, standing beside a granite boulder on a high-altitude Himalayan moraine above a deep mountain valley",
    aspect: "landscape" as const,
  },
];

export default async function StoryPage(props: StoryProps) {
  const story = await getStory(props);

  return (
    <PageTurn key={story.slug}>
      <article className="site-width feature-story">
        <PageSchema
          name={story.title}
          path={`/discover/${story.slug}`}
          description={story.intro}
        />
        <header className="story-lead">
          <div>
            <h1>{story.title}</h1>
            <p>{story.intro}</p>
            <div className="detail-actions">
              <Link
                className="cta cta-accent"
                transitionTypes={["nav-forward"]}
                href={story.href}
              >
                {story.action}
                <ArrowUpRight size={18} />
              </Link>
              {story.slug === "community" && (
                <Link
                  className="text-link"
                  transitionTypes={["reading"]}
                  href="/trips"
                >
                  Browse all 54 trips <ArrowRight size={18} />
                </Link>
              )}
            </div>
          </div>
          <div className="story-image">
            <Image
              src={photoPath(story.image)}
              alt={story.imageAlt ?? ""}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width:800px) 96vw, 47vw"
            />
            <LandscapeViewer title={story.title} src={photoPath(story.image)} />
          </div>
        </header>
        {story.slug === "team" && (
          <section
            className="team-portraits"
            aria-label="Guiding and alpine leadership scenes in Nepal"
          >
            {guidePortraits.map((portrait) => (
              <div
                key={portrait.src}
                className={
                  portrait.aspect === "portrait"
                    ? "team-portrait-frame team-portrait-tall"
                    : "team-portrait-frame"
                }
              >
                <Image
                  src={portrait.src}
                  alt={portrait.alt}
                  fill
                  sizes={
                    portrait.aspect === "portrait"
                      ? "(max-width:760px) 92vw, 24vw"
                      : "(max-width:760px) 92vw, 36vw"
                  }
                />
              </div>
            ))}
          </section>
        )}
        <div className="story-columns">
          <div>
            {story.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
            <div className="article-links">
              <Link
                className="text-link"
                transitionTypes={["nav-forward"]}
                href={story.href}
              >
                {story.action}
                <ArrowRight size={18} />
              </Link>
              {(story.slug === "team" || story.slug === "partnerships") && (
                <Link
                  className="text-link"
                  transitionTypes={["reading"]}
                  href="/credentials"
                >
                  Credentials &amp; licences <ArrowRight size={18} />
                </Link>
              )}
              {(story.slug === "partnerships" ||
                story.slug === "planning-notes") && (
                <a className="text-link" href="/planning-brief.pdf" download>
                  <FileDown size={18} /> Group planning sheet (PDF, 1 page)
                </a>
              )}
            </div>
          </div>
          <nav aria-label="Further reading">
            <h2>More from Frontier Treks</h2>
            <Link transitionTypes={["reading"]} href="/pages/about">
              About us
            </Link>
            {stories
              .filter((item) => item !== story)
              .map((item) => (
                <Link
                  transitionTypes={["reading"]}
                  href={`/discover/${item.slug}`}
                  key={item.slug}
                >
                  {item.title}
                </Link>
              ))}
            <Link transitionTypes={["reading"]} href="/credentials">
              Credentials &amp; licences
            </Link>
            <Link transitionTypes={["reading"]} href="/policies">
              Pricing &amp; policies
            </Link>
            <Link transitionTypes={["reading"]} href="/pages/travel-guide">
              Travel guide
            </Link>
          </nav>
        </div>
      </article>
    </PageTurn>
  );
}
