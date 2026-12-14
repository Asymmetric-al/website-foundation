import { LayoutGrid, List } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { encodeFilterParams } from "@/lib/canonical-ids";
import type { NormalizedFilterParams } from "@/lib/canonical-ids";

interface CatalogueViewsProps {
  view: "highlights" | "list";
  filters: Omit<NormalizedFilterParams, "view">;
}

export const CatalogueViews = ({ view, filters }: CatalogueViewsProps) => {
  const t = useTranslations("Trips");
  const galleryQuery = encodeFilterParams({ ...filters, view: "highlights" });
  const listQuery = encodeFilterParams({ ...filters, view: "list" });

  const gallery = galleryQuery.size
    ? `/trips?${galleryQuery.toString()}`
    : "/trips";

  return (
    <nav aria-label={t("resultsLayoutAria")} className="catalogue-views">
      <Link
        aria-current={view === "highlights" ? "page" : undefined}
        href={gallery}
        prefetch={true}
        scroll={false}
        transitionTypes={["rearrange"]}
      >
        <LayoutGrid aria-hidden size={16} />
        {t("viewHighlights")}
      </Link>
      <Link
        aria-current={view === "list" ? "page" : undefined}
        href={`/trips?${listQuery.toString()}`}
        prefetch={true}
        scroll={false}
        transitionTypes={["rearrange"]}
      >
        <List aria-hidden data-mirror="" size={17} />
        {t("viewList")}
      </Link>
    </nav>
  );
};
