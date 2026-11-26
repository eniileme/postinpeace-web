import { ImageResponse } from "next/og";

export const alt = "Post in Peace — Post publicly. On your own terms.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at 85% 15%, rgba(255,0,128,0.35), transparent 40%), linear-gradient(145deg, #F7F1EA 0%, #EFE6DB 55%, #F7F1EA 100%)",
          color: "#141014",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#D6006C",
          }}
        >
          Post in Peace
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              maxWidth: 900,
            }}
          >
            Post publicly. On your own terms.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#3A3238",
              maxWidth: 780,
              lineHeight: 1.35,
            }}
          >
            Discover, review and block Instagram accounts so you can create
            with clearer boundaries.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            color: "#6D646B",
          }}
        >
          postinpeace.app
        </div>
      </div>
    ),
    { ...size },
  );
}
