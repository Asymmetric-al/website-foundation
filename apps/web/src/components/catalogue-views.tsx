import { LayoutGrid, List } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { encodeFilterParams } from "@/lib/canonical-ids";
import type { NormalizedFilterParams } from "@/lib/canonical-ids";

interface CatalogueViewsProps {
  view: "highlights" | "list";
  filters: Omit<NormalizedFilterParams, "view">;
}

export const CatalogueViews = ({ view, filters }: CatalogueViewsProps) => {
  const galleryQuery = encodeFilterParams({ ...filters, view: "highlights" });
  const listQuery = encodeFilterParams({ ...filters, view: "list" });

  const gallery = galleryQuery.size
    ? `/trips?${galleryQuery.toString()}`
    : "/trips";

  return (
    <nav className="catalogue-views" aria-label="Results layout">
      <Link
        href={gallery}
        prefetch={true}
        transitionTypes={["rearrange"]}
        scroll={false}
        aria-current={view === "highlights" ? "page" : undefined}
      >
        <LayoutGrid size={16} aria-hidden />
        Highlights
      </Link>
      <Link
        href={`/trips?${listQuery.toString()}`}
        prefetch={true}
        transitionTypes={["rearrange"]}
        scroll={false}
        aria-current={view === "list" ? "page" : undefined}
      >
        <List size={17} aria-hidden />
        List
      </Link>
    </nav>
  );
};
