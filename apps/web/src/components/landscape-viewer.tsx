import { Expand } from "lucide-react";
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
}) => (
  <Dialog>
    <DialogTrigger
      className="landscape-open"
      aria-label={`Expand image for ${title}`}
    >
      <Expand size={19} aria-hidden />
    </DialogTrigger>
    <DialogContent className="landscape-dialog">
      <DialogTitle>{title}</DialogTitle>
      <div className="landscape-full">
        <Image fill alt="" src={src} sizes="96vw" />
      </div>
    </DialogContent>
  </Dialog>
);
