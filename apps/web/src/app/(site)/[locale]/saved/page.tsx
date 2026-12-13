import { Suspense } from "react";

import { PageTurn } from "@/components/page-turn";
import { SavedList } from "@/components/saved-list";
import { noIndexMetadata } from "@/lib/page-metadata";
import type { SavedTripSummary } from "@/lib/trip-paths";
import { trips } from "@/lib/trips";

export const metadata = { title: "Saved trips", robots: noIndexMetadata };

const catalog: SavedTripSummary[] = trips.map(
  ({
    activity,
    activityId,
    days,
    elevation,
    elevationKindId,
    excludes,
    grade,
    gradeId,
    image,
    includes,
    name,
    question,
    region,
    regionId,
    slug,
    summary,
  }) => ({
    activity,
    activityId,
    days,
    elevation,
    elevationKindId,
    excludes,
    grade,
    gradeId,
    image,
    includes,
    name,
    question,
    region,
    regionId,
    slug,
    summary,
  })
);

export default function SavedPage() {
  return (
    <PageTurn>
      <section className="catalog site-width">
        <h1>Saved trips</h1>
        <Suspense fallback={<output>Loading your saved trips…</output>}>
          <SavedList catalog={catalog} />
        </Suspense>
      </section>
    </PageTurn>
  );
}
