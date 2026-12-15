"use client";

import type { ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import {
  customDraftKey,
  updatePlannerDraftField,
} from "@/lib/planner-draft-memory";

export const CustomTripLink = ({
  children,
  href = "/plan?purpose=custom",
  onNavigate,
  scope = "",
  search,
}: {
  children: ReactNode;
  href?: string;
  onNavigate?: () => void;
  scope?: string;
  search: string;
}) => (
  <Link
    className="text-link"
    href={href}
    onNavigate={() => {
      // Only a same-tab handoff can carry free text without putting it in a URL.
      updatePlannerDraftField(
        customDraftKey(scope),
        "searchIdea",
        search.trim(),
        false
      );
      onNavigate?.();
    }}
    transitionTypes={["nav-forward"]}
  >
    {children}
  </Link>
);
