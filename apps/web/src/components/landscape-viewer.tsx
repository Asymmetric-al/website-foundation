import { Expand } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const LandscapeViewer = ({
  title,
  src,
}: {
  title: string;
  src: string;
}) => {
  const t = useTranslations("Common");

  return (
    <Dialog>
      <DialogTrigger
        aria-label={t("expandImage", { title })}
        className="landscape-open"
      >
        <Expand aria-hidden size={19} />
      </DialogTrigger>
      <DialogContent className="landscape-dialog">
        <DialogTitle>{title}</DialogTitle>
        <div className="landscape-full">
          <Image alt="" fill sizes="96vw" src={src} />
        </div>
      </DialogContent>
    </Dialog>
  );
};
