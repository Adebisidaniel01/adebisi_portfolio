import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} - ${site.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a192f",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "2px solid #64ffda",
              color: "#64ffda",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            DA
          </div>
          <div style={{ color: "#8892b0", fontSize: 24 }}>adebisi-portfolio.vercel.app</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#64ffda", fontSize: 28, marginBottom: 18 }}>Full-stack Web Developer</div>
          <div
            style={{
              color: "#ccd6f6",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 980,
            }}
          >
            Daniel Adebisi
          </div>
          <div
            style={{
              color: "#8892b0",
              fontSize: 32,
              lineHeight: 1.4,
              marginTop: 24,
              maxWidth: 900,
            }}
          >
            Building products end to end — from clean interfaces to real systems.
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, color: "#64ffda", fontSize: 24 }}>
          <span>Director of Operations @ SupreCart</span>
          <span style={{ color: "#233554" }}>•</span>
          <span>React / Next.js / Node.js</span>
          <span style={{ color: "#233554" }}>•</span>
          <span>Nigeria</span>
        </div>
      </div>
    ),
    size
  );
}
