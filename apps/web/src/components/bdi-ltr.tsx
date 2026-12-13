import type { ReactNode } from "react";

export const BdiLtr = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <bdi dir="ltr" className={className}>
    {children}
  </bdi>
);
