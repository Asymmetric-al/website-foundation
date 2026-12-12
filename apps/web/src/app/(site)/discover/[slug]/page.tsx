import { ArrowRight, ArrowUpRight } from "lucide-react";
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

export const generateMetadata = async (props: StoryProps) => {
  const story = await getStory(props);

  return routeMetadata(`/discover/${story.slug}`, story.title, story.intro);
};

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
            <Link
              className="cta"
              transitionTypes={["nav-forward"]}
              href={story.href}
            >
              {story.action}
              <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="story-image">
            <Image
              src={photoPath(story.image)}
              alt=""
              fill
              preload
              sizes="(max-width:800px) 96vw, 47vw"
            />
            <LandscapeViewer title={story.title} src={photoPath(story.image)} />
          </div>
        </header>
        <div className="story-columns">
          <div>
            {story.sections.map((section) => (
              <section key={section.title}>
                <h2>{section.title}</h2>
                <p>{section.body}</p>
              </section>
            ))}
            <Link
              className="text-link"
              transitionTypes={["nav-forward"]}
              href={story.href}
            >
              {story.action}
              <ArrowRight size={18} />
            </Link>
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
            <Link transitionTypes={["reading"]} href="/pages/travel-guide">
              Travel guide
            </Link>
          </nav>
        </div>
      </article>
    </PageTurn>
  );
}
