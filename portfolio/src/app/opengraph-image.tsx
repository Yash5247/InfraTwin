import { ImageResponse } from "next/og";

export const alt =
  "InfraTwin — Automated Data Centre Infrastructure and Site Reliability Engineering laboratory by Yash Mathur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#070b14",
          color: "#e8eef7",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#67e8f9",
            }}
          >
            Engineering case study
          </div>
          <div style={{ display: "flex", color: "#94a3b8", fontSize: 18 }}>
            Yash Mathur
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700 }}>
            InfraTwin
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 28,
              color: "#cbd5e1",
              maxWidth: 920,
              lineHeight: 1.35,
            }}
          >
            Automated Data Centre Infrastructure, DevSecOps and Site Reliability
            Engineering
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#94a3b8",
            fontSize: 20,
            borderTop: "1px solid #243044",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex" }}>
            Automate. Secure. Observe. Recover.
          </div>
          <div style={{ display: "flex" }}>Recorded laboratory evidence</div>
        </div>
      </div>
    ),
    size,
  );
}
