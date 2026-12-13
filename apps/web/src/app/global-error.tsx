"use client";

import Link from "next/link";
import { useEffect } from "react";

import { contact } from "@/lib/contact";
import { describeBoundaryError } from "@/lib/error-detail";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Global error boundary:", describeBoundaryError(error));
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "2rem 1.25rem",
          background: "#f6f2e9",
          color: "#142228",
          fontFamily: "system-ui, -apple-system, sans-serif",
          lineHeight: 1.6,
        }}
      >
        <title>Frontier Treks — Page unavailable</title>
        <main style={{ maxWidth: "36rem" }} role="alert">
          <p
            style={{
              margin: "0 0 0.75rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#9a3b14",
            }}
          >
            Frontier Treks · Kathmandu
          </p>
          <h1 style={{ margin: "0 0 0.75rem", fontSize: "2rem" }}>
            Something went wrong
          </h1>
          <p style={{ margin: "0 0 1.5rem", color: "#3d4d54" }}>
            We couldn’t finish loading this page. Try reloading, return to the
            homepage, or contact our Kathmandu office directly at{" "}
            <a href={`mailto:${contact.email}`} style={{ color: "#142228" }}>
              {contact.email}
            </a>
            .
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={() => {
                retry();
              }}
              style={{
                padding: "0.75rem 1.35rem",
                borderRadius: "999px",
                border: "none",
                background: "#b54516",
                color: "#ffffff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                padding: "0.75rem 1.35rem",
                borderRadius: "999px",
                border: "1px solid #142228",
                color: "#142228",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Return home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
