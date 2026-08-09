import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Rajesh Gandhar — Full Stack Commerce Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080b0f",
          padding: "72px 80px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Grid lines background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(168,255,62,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Top — Logo + label */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative" }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              backgroundColor: "#a8ff3e",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#080b0f",
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            R
          </div>
          <span
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: 13,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#a8ff3e",
            }}
          >
            Full Stack Commerce Engineer
          </span>
        </div>

        {/* Center — Main content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, position: "relative" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#f0f4f8",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Rajesh Gandhar
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#8b95a1",
              fontWeight: 400,
              lineHeight: 1.4,
              maxWidth: 700,
            }}
          >
            Building eCommerce &amp; marketplace systems that actually ship.
          </div>
        </div>

        {/* Bottom — Tags */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, position: "relative" }}>
          {["VedaGlow", "Real Estate Marketplace", "React · Node.js · PostgreSQL"].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  padding: "6px 14px",
                  borderRadius: 6,
                  border: "1px solid rgba(255,255,255,0.08)",
                  backgroundColor: "rgba(255,255,255,0.03)",
                  color: "#4a5568",
                  fontSize: 13,
                  fontFamily: "ui-monospace, monospace",
                }}
              >
                {tag}
              </div>
            )
          )}
          <div style={{ flex: 1 }} />
          <div style={{ color: "#4a5568", fontSize: 13, fontFamily: "ui-monospace, monospace" }}>
            rajeshgandhar.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
