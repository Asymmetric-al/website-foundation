"use client";

import { buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const PublishingGuide = () => (
  <Dialog>
    <DialogTrigger
      className={buttonVariants({
        className: "min-h-11 motion-reduce:transition-none",
        variant: "outline",
      })}
    >
      How publishing works
    </DialogTrigger>
    <DialogContent className="publishing-dialog">
      <DialogHeader>
        <DialogTitle>How publishing works</DialogTitle>
        <DialogDescription>
          Saving a draft keeps the current published page in place. A signed-in
          editor can review the draft privately. Publishing makes the new
          revision available on the next request.
        </DialogDescription>
      </DialogHeader>
    </DialogContent>
  </Dialog>
);
