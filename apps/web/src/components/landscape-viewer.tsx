import { Expand } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { imagePathBlurProps } from "@/lib/image-placeholders";

export const LandscapeViewer = ({
  title,
  src,
  sizes = "(max-width: 960px) 92vw, 50vw",
}: {
  title: string;
  src: string;
  sizes?: string;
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
          <Image
            alt=""
            fill
            sizes={sizes}
            src={src}
            {...imagePathBlurProps(src)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
