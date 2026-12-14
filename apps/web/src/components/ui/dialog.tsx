"use client";

import * as DialogPrimitive from "@ui-sdk/react/dialog";
import { cn } from "cn";
import { XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import * as React from "react";

import { Button } from "@/components/ui/button";

const Dialog = ({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Dialog>) => (
  <DialogPrimitive.Dialog {...props} />
);

const DialogTrigger = ({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.DialogTrigger>) => (
  <DialogPrimitive.DialogTrigger {...props} />
);

const DialogClose = ({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.DialogClose>) => (
  <DialogPrimitive.DialogClose {...props} />
);

const DialogOverlay = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.DialogBackdrop>) => (
  <DialogPrimitive.DialogBackdrop
    className={cn(
      "data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 data-closed:fill-mode-forwards fixed inset-0 bg-black/10 duration-200 ease-[var(--quick-out)] supports-backdrop-filter:backdrop-blur-xs",
      className
    )}
    {...props}
  />
);

const DialogContent = ({
  className,
  children,
  showCloseButton = true,
  ...props
}: Omit<
  React.ComponentProps<typeof DialogPrimitive.DialogContent>,
  "children"
> & {
  children?: React.ReactNode;
  showCloseButton?: boolean;
}) => {
  const t = useTranslations();
  const closeLabel = t.has("Common.close") ? t("Common.close") : "Close";

  return (
    <>
      <DialogOverlay />
      <DialogPrimitive.DialogContent
        className={cn(
          "bg-popover text-popover-foreground ring-foreground/10 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:fill-mode-forwards data-closed:zoom-out-95 fixed top-1/2 left-1/2 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl p-4 text-sm ring-1 outline-hidden duration-200 ease-[var(--quick-out)] sm:max-w-sm",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.DialogClose
            render={
              <Button
                variant="ghost"
                className="absolute end-2 top-2 size-11 min-h-11 min-w-11"
                size="icon"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">{closeLabel}</span>
          </DialogPrimitive.DialogClose>
        )}
      </DialogPrimitive.DialogContent>
    </>
  );
};

const DialogHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="dialog-header"
    className={cn("flex flex-col gap-2", className)}
    {...props}
  />
);

const DialogFooter = ({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean;
}) => {
  const t = useTranslations();
  const closeLabel = t.has("Common.close") ? t("Common.close") : "Close";

  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "bg-muted/50 -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t p-4 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.DialogClose
          render={<Button variant="outline" className="min-h-11 px-4" />}
        >
          {closeLabel}
        </DialogPrimitive.DialogClose>
      )}
    </div>
  );
};

const DialogTitle = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.DialogTitle>) => (
  <DialogPrimitive.DialogTitle
    className={cn("text-base leading-none font-medium", className)}
    {...props}
  />
);

const DialogDescription = ({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.DialogDescription>) => (
  <DialogPrimitive.DialogDescription
    className={cn(
      "text-muted-foreground *:[a]:hover:text-foreground text-sm *:[a]:underline *:[a]:underline-offset-3",
      className
    )}
    {...props}
  />
);

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
};
