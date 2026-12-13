"use client";

import { useTranslations } from "next-intl";

import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const PublishingGuide = () => {
  const t = useTranslations("PublishingGuide");

  return (
    <Dialog>
      <DialogTrigger
        className={buttonVariants({
          className: "min-h-11 motion-reduce:transition-none",
          variant: "outline",
        })}
      >
        {t("trigger")}
      </DialogTrigger>
      <DialogContent className="publishing-dialog">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};
