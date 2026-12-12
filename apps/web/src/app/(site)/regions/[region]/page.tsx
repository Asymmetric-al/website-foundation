import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LandscapeViewer } from "@/components/landscape-viewer";
import { PageSchema } from "@/components/page-schema";
import { TripDirectory } from "@/components/trip-directory";
import { routeMetadata } from "@/lib/page-metadata";
import { isAbroad, regionalNotes, regionPath } from "@/lib/regions";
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

  return (
    <article className="site-width detail region-page">
      <PageSchema
        path={regionPath(note.name)}
        name={note.name}
        description={note.intro}
      />
      <Link href="/#regions" className="text-link">
        <ArrowLeft size={18} />
        All regions
      </Link>
      <div className="detail-intro">
        <div>
          <span className="eyebrow">
            {isAbroad(note.name) ? "Beyond Nepal" : "Field guide · Nepal"}
          </span>
          <h1>{note.name}</h1>
          <h2>{note.headline}</h2>
          <p>{note.intro}</p>
          <p>{note.choice}</p>
        </div>
        <div className="detail-photo">
          <Image
            src={photoPath(note.image)}
            alt=""
            fill
            sizes="(max-width:960px) 92vw, 48vw"
            preload
          />
          <LandscapeViewer title={note.name} src={photoPath(note.image)} />
        </div>
      </div>
      <section className="regional-routes">
        <h2>Trips in {note.name}</h2>
        <TripDirectory items={routes} />
      </section>
      <aside className="guide-question">
        <span className="eyebrow">Ask a guide</span>
        <p>{note.question}</p>
        <Link className="text-link" href={`/plan?region=${note.name}`}>
          Start with this question <ArrowRight size={18} />
        </Link>
      </aside>
    </article>
  );
}
