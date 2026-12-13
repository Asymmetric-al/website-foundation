"use client";

import { HelpCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const renderStrong = (chunks: ReactNode) => <strong>{chunks}</strong>;

export const GradeGuide = () => {
  const t = useTranslations("GradeGuide");
  const tCommon = useTranslations("Common");

  const categories = [
    {
      id: "trekking",
      name: tCommon("activities.trekking"),
      detail: t("trekkingDetail"),
    },
    {
      id: "peak-climbing",
      name: tCommon("activities.peak-climbing"),
      detail: t("peakClimbingDetail"),
    },
    {
      id: "expedition",
      name: tCommon("activities.expedition"),
      detail: t("expeditionDetail"),
    },
    {
      id: "helicopter-tour",
      name: tCommon("activities.helicopter-tour"),
      detail: t("helicopterDetail"),
    },
  ];

  return (
    <Dialog>
      <DialogTrigger
        render={<Button className="grade-guide-trigger" variant="outline" />}
      >
        <HelpCircle aria-hidden="true" size={17} />
        {t("trigger")}
      </DialogTrigger>
      <DialogContent className="grade-guide-dialog">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
        <dl className="grade-guide-list">
          {categories.map((item) => (
            <div key={item.id}>
              <dt>{item.name}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="grade-guide-note">
          {t.rich("note", { strong: renderStrong })}
        </p>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  );
};
