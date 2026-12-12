import { ImageResponse } from "next/og";

export const alt = "Website foundation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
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
    size
  );
}
