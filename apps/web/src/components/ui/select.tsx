"use client";

import * as SelectPrimitive from "@ui-sdk/react/select";
import { cn } from "cn";
import { ChevronDownIcon, CheckIcon } from "lucide-react";
import * as React from "react";

const { Select } = SelectPrimitive;

const SelectGroup = ({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectGroup>) => (
  <SelectPrimitive.SelectGroup
    className={cn("scroll-my-1 p-1", className)}
    {...props}
  />
);

const SelectValue = ({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectValue>) => (
  <SelectPrimitive.SelectValue
    className={cn("flex min-w-0 flex-1 text-start", className)}
    {...props}
  />
);

const SelectTrigger = ({
  className,
  size = "default",
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof SelectPrimitive.SelectTrigger>,
  "children"
> & {
  children?: React.ReactNode;
  size?: "sm" | "default";
}) => (
  <SelectPrimitive.SelectTrigger
    data-size={size}
    className={cn(
      "flex items-center justify-between disabled:opacity-50",
      className
    )}
    {...props}
  >
    {children}
    <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4" />
  </SelectPrimitive.SelectTrigger>
);

const SelectContent = ({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.SelectContent>) => (
  <SelectPrimitive.SelectContent
    side={side}
    sideOffset={sideOffset}
    align={align}
    alignOffset={alignOffset}
    alignItemWithTrigger={alignItemWithTrigger}
    data-align-trigger={alignItemWithTrigger}
    className={cn(
      "bg-popover text-popover-foreground ring-foreground/10 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:fill-mode-forwards data-closed:zoom-out-95 relative max-h-(--available-height) w-max max-w-[min(24rem,92vw)] min-w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg shadow-md ring-1 transition-none duration-150 ease-[var(--quick-out)] data-[align-trigger=true]:animate-none",
      className
    )}
    {...props}
  />
);

const SelectItem = ({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof SelectPrimitive.SelectItem>, "children"> & {
  children: string;
}) => (
  <SelectPrimitive.SelectItem
    className={cn(
      "focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1.5 ps-1.5 pe-8 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
      className
    )}
    {...props}
  >
    <SelectPrimitive.SelectItemText className="flex min-w-0 flex-1 gap-2 text-start leading-snug whitespace-normal">
      {children}
    </SelectPrimitive.SelectItemText>
    <SelectPrimitive.SelectItemIndicator className="pointer-events-none absolute end-2 flex size-4 items-center justify-center">
      <CheckIcon className="pointer-events-none" />
    </SelectPrimitive.SelectItemIndicator>
  </SelectPrimitive.SelectItem>
);

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
};
