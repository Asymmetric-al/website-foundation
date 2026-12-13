import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import {
  PageTurn,
  RegionCaption,
  SharedLandscape,
} from "@/components/page-turn";
import { TripHighlightsDirectory } from "@/components/trip-directory";
import { Link } from "@/i18n/navigation";
import { isAbroadRegion, normalizeRegionId } from "@/lib/canonical-ids";
import { routeMetadata } from "@/lib/page-metadata";
import {
  locationName,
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
  const regionId = normalizeRegionId(region);

  return regionalNotes.find(({ id }) => id === regionId) ?? notFound();
};

const planRegionLabel = (name: string) =>
  `Plan ${/^[AEIOU]/u.test(name) ? "an" : "a"} ${name} trip`;

export const generateStaticParams = () =>
  regionalNotes.map(({ id }) => ({ region: id }));

export const generateMetadata = async (
  props: RegionProps,
  parent: ResolvingMetadata
): Promise<Metadata> => {
  const [note, { metadataBase }] = await Promise.all([
    getRegion(props),
    parent,
  ]);

  return routeMetadata(
    regionPath(note.name),
    `${note.name} region guide and trips`,
    note.intro,
    metadataBase !== null
  );
};

export default async function RegionPage(props: RegionProps) {
  const note = await getRegion(props);
  const routes = trips.filter((trip) => trip.regionId === note.id);

  const next =
    regionalNotes[(regionalNotes.indexOf(note) + 1) % regionalNotes.length];

  return (
    <PageTurn key={note.id}>
      <article className="site-width detail region-page">
        <PageSchema
          path={regionPath(note.id)}
          name={note.name}
          description={note.intro}
        />
        <nav className="region-turn" aria-label="Field guides">
          <Link
            transitionTypes={["nav-back", `region-${note.id}`]}
            href={`/#${regionAnchor(note.id)}`}
            className="text-link"
          >
            <ArrowLeft size={18} />
            All regions
          </Link>
          <Link
            transitionTypes={["nav-forward"]}
            href={regionPath(next.id)}
            className="text-link"
          >
            <span>Next guide</span> {next.name}
            <ArrowRight size={18} />
          </Link>
        </nav>
        <SharedLandscape name={`region-${note.id}`}>
          <div className="region-cover">
            <Image
              src={photoPath(note.image)}
              alt=""
              fill
              sizes="90vw"
              preload
              fetchPriority="high"
            />
            <RegionCaption region={note.id}>
              <div>
                <h1>{note.name}</h1>
                <p>
                  {isAbroadRegion(note.id)
                    ? `Beyond Nepal · ${locationName(note.id)}`
                    : "Nepal"}{" "}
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
          <TripHighlightsDirectory items={routes} />
        </section>
        <aside className="guide-question">
          <span className="eyebrow">Ask our Kathmandu guides</span>
          <p>{note.question}</p>
          <div className="detail-actions">
            <Link
              transitionTypes={["nav-forward"]}
              className="cta cta-accent"
              href={`/plan?region=${note.id}`}
            >
              {planRegionLabel(note.name)} <ArrowUpRight size={18} />
            </Link>
          </div>
          <p className="action-note">
            Opens a pre-filled email draft for {note.name}—edit your dates and
            questions before you send.
          </p>
        </aside>
      </article>
    </PageTurn>
  );
}
