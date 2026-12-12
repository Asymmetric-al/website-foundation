import { ViewTransition } from "react";
import type { ReactNode } from "react";

const directions = {
  default: "none",
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
};

export const PageTurn = ({ children }: { children: ReactNode }) => (
  <ViewTransition
    default="none"
    enter={{ ...directions, reading: "fade-in" }}
    exit={{ ...directions, reading: "fade-out" }}
  >
    {children}
  </ViewTransition>
);

// A landscape can occur on several routes. Pair it only on a link that names it.
export const SharedLandscape = ({
  name,
  children,
}: {
  name: string;
  children: ReactNode;
}) => (
  <ViewTransition
    name={name}
    default="none"
    share={{ [name]: "morph", default: "none" }}
  >
    {children}
  </ViewTransition>
);

// The cover and its caption change aspect ratio independently. Keep type out
// of the photograph's crop and only pair captions for the selected guide.
export const RegionCaption = ({
  region,
  children,
}: {
  region: string;
  children: ReactNode;
}) => (
  <ViewTransition
    name={`caption-${region}`}
    default="none"
    share={{ [`region-${region}`]: "guide-caption", default: "none" }}
  >
    {children}
  </ViewTransition>
);
