import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea";
import { cn } from "cn";
import * as React from "react";

const Textarea = ({
  className,
  ...props
}: React.ComponentProps<typeof TextareaPrimitive>) => (
  <TextareaPrimitive
    data-slot="textarea"
    className={cn(
      "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-ring disabled:bg-input/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 flex field-sizing-content min-h-16 w-full rounded-lg border bg-transparent px-2.5 py-2 text-base outline-hidden transition-colors focus-visible:outline-[3px] focus-visible:outline-offset-[2px] focus-visible:outline-solid disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3",
      className
    )}
    {...props}
  />
);

export { Textarea };
