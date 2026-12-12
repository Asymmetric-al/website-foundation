import { ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import {
  PageTurn,
  RegionCaption,
  SharedLandscape,
} from "@/components/page-turn";
import { TripDirectory } from "@/components/trip-directory";
import { routeMetadata } from "@/lib/page-metadata";
import {
  isAbroad,
  regionalNotes,
  regionPath,
  regionAnchor,
} from "@/lib/regions";
import { photoPath, trips } from "@/lib/trips";

interface RegionProps {
  params: Promise<{ region: string }>;
}

const getRegion = async ({ params }: RegionProps) => {
  const { region } = await params;

  return (
    regionalNotes.find(({ name }) => name.toLowerCase() === region) ??
    notFound()
  );
};

export const generateMetadata = async (props: RegionProps) => {
  const note = await getRegion(props);

  return routeMetadata(
    regionPath(note.name),
    `${note.name} region guide and trips`,
    note.intro
  );
};

export default async function RegionPage(props: RegionProps) {
  const note = await getRegion(props);
  const routes = trips.filter((trip) => trip.region === note.name);

  const next =
    regionalNotes[(regionalNotes.indexOf(note) + 1) % regionalNotes.length];

  return (
    <PageTurn key={note.name}>
      <article className="site-width detail region-page">
        <PageSchema
          path={regionPath(note.name)}
          name={note.name}
          description={note.intro}
        />
        <nav className="region-turn" aria-label="Field guides">
          <Link
            transitionTypes={["nav-back", `region-${note.name}`]}
            href={`/#${regionAnchor(note.name)}`}
            className="text-link"
          >
            <ArrowLeft size={18} />
            All regions
          </Link>
          <Link
            transitionTypes={["nav-forward"]}
            href={regionPath(next.name)}
            className="text-link"
          >
            <span>Next guide</span> {next.name}
            <ArrowRight size={18} />
          </Link>
        </nav>
        <SharedLandscape name={`region-${note.name}`}>
          <div className="region-cover">
            <Image
              src={photoPath(note.image)}
              alt=""
              fill
              sizes="90vw"
              preload
            />
            <RegionCaption region={note.name}>
              <div>
                <h1>{note.name}</h1>
                <p>
                  {isAbroad(note.name) ? "Beyond Nepal" : "Nepal"}{" "}
                  <span aria-hidden> / </span>{" "}
                  <a href="#regional-trips">
                    {routes.length} {routes.length === 1 ? "trip" : "trips"}{" "}
                    <ArrowDown size={16} />
                  </a>
                </p>
              </div>
            </RegionCaption>
            <LandscapeViewer title={note.name} src={photoPath(note.image)} />
          </div>
        </SharedLandscape>
        <div className="region-letter">
          <h2 className="field-voice">{note.headline}</h2>
          <div>
            <p>{note.intro}</p>
            <p>{note.choice}</p>
          </div>
        </div>
        <section className="regional-routes" id="regional-trips">
          <h2>Trips in {note.name}</h2>
          <TripDirectory items={routes} />
        </section>
        <aside className="guide-question">
          <span className="eyebrow">Ask a guide</span>
          <p>{note.question}</p>
          <Link
            transitionTypes={["nav-forward"]}
            className="text-link"
            href={`/plan?region=${note.name}`}
          >
            Start with this question <ArrowRight size={18} />
          </Link>
        </aside>
      </article>
    </PageTurn>
  );
}
