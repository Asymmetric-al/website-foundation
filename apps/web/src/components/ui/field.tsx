"use client";

import { cn } from "cn";
import type * as React from "react";

export {
  Field,
  FieldLabel,
  FieldError,
  FieldDescription,
} from "@ui-sdk/react/field";

export const FieldGroup = ({
  className,
  ...props
}: React.ComponentProps<"div">) => (
  <div
    data-slot="field-group"
    className={cn(
      "group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
      className
    )}
    {...props}
  />
);
