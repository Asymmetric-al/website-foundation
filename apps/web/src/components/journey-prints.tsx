import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { SharedLandscape } from "@/components/page-turn";
import { RouteFacts } from "@/components/route-facts";
import { SaveTrip } from "@/components/saved-trips";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@/i18n/navigation";
import { locationName } from "@/lib/regions";
import { findTrip, photoPath, tripPath } from "@/lib/trips";

const prints = [
  {
    slug: "manaslu-circuit",
    subject: "High passes",
    title: "Circuit over the Larkya La",
  },
  {
    slug: "gokyo-lakes",
    subject: "Glacial lakes",
    title: "High valleys beside the Ngozumpa",
  },
  {
    slug: "ama-dablam",
    subject: "Expeditions",
    title: "Technical Khumbu pyramid",
  },
].flatMap(({ slug, subject, title }) => {
  const trip = findTrip(slug);

  return trip ? [{ trip, subject, title }] : [];
});

export const JourneyPrints = () => (
  <Tabs className="prints" defaultValue="manaslu-circuit">
    <TabsList aria-label="Choose a landscape" className="print-tabs">
      {prints.map(({ trip, subject }) => (
        <TabsTrigger key={trip.slug} value={trip.slug}>
          {subject}
        </TabsTrigger>
      ))}
    </TabsList>
    {prints.map(({ trip, title }) => (
      <TabsContent
        key={trip.slug}
        value={trip.slug}
        keepMounted
        className="print-panel"
      >
        <figure>
          <div>
            <SharedLandscape name={`trip-${trip.slug}`}>
              <Image
                src={photoPath(trip.image)}
                fill
                sizes="(max-width: 800px) 90vw, 46vw"
                alt=""
              />
            </SharedLandscape>
          </div>
          <figcaption>{locationName(trip.region)}</figcaption>
        </figure>
        <div className="print-brief">
          <p className="field-voice">{title}</p>
          <h3>{trip.name}</h3>
          <p>{trip.summary}</p>
          <RouteFacts trip={trip} />
          <div className="detail-actions">
            <Link
              className="cta"
              transitionTypes={["nav-forward", `trip-${trip.slug}`]}
              href={tripPath(trip)}
            >
              Explore {trip.activityId === "expedition" ? "expedition" : "trek"}{" "}
              <ArrowUpRight size={18} />
            </Link>
            <SaveTrip name={trip.name} slug={trip.slug} showLabel />
          </div>
        </div>
      </TabsContent>
    ))}
  </Tabs>
);
