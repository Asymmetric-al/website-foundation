"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { describeBoundaryError } from "@/lib/error-detail";

export default function SiteError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const t = useTranslations("Error");

  useEffect(() => {
    console.error("Route error boundary:", describeBoundaryError(error));
  }, [error]);

  return (
    <section className="site-width article-page" role="alert">
      <h1>{t("title")}</h1>
      <p>{t("body")}</p>
      <div className="detail-actions">
        <Button
          className="cta cta-accent"
          onClick={() => {
            retry();
          }}
          type="button"
        >
          {t("tryAgain")}
        </Button>
        <Link className="cta cta-outline" href="/trips">
          {t("exploreTrips")}
        </Link>
        <Link className="text-link" href="/">
          {t("returnHome")}
        </Link>
      </div>
    </section>
  );
}
