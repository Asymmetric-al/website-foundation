import type { ReactNode } from "react";

import { splitIsolatedLtrTokens } from "@/lib/i18n/ltr-tokens";

export type { IsolatedLtrTokenSegment } from "@/lib/i18n/ltr-tokens";

export { splitIsolatedLtrTokens } from "@/lib/i18n/ltr-tokens";

const isNoWrapLtrToken = (token: string): boolean =>
  token.startsWith("USD") || token === "Pvt. Ltd.";

export const BdiLtr = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <bdi className={className} dir="ltr">
    {children}
  </bdi>
);

export const IsolatedLtrTokens = ({ text }: { text: string }): ReactNode => {
  const segments = splitIsolatedLtrTokens(text);

  if (segments.length === 1 && !segments[0]?.isolateLtr) {
    return text;
  }

  let offset = 0;

  return segments.map((segment) => {
    const start = offset;
    offset += segment.text.length;

    if (!segment.isolateLtr) {
      return segment.text;
    }

    return (
      <bdi
        className={
          isNoWrapLtrToken(segment.text) ? "whitespace-nowrap" : undefined
        }
        dir="ltr"
        key={`${start}:${segment.text}`}
      >
        {segment.text}
      </bdi>
    );
  });
};
