import { ImageResponse } from "next/og";

import { socialImage } from "@/lib/page-metadata";

export const dynamic = "force-static";

export const GET = () =>
  new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#195840",
        color: "#ffffff",
        display: "flex",
        fontSize: 112,
        height: "100%",
        padding: 96,
        width: "100%",
      }}
    >
      Website foundation
    </div>,
    { width: socialImage.width, height: socialImage.height }
  );
