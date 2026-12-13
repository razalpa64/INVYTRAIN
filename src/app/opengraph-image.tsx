/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "INVYTRA — Build a Brighter Tomorrow";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "brand", "invytra-logo.jpg")
  );
  const base64Logo = `data:image/jpeg;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#F3EEE6",
          color: "#252525",
          padding: "56px 64px",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            width: "58%",
            paddingRight: "32px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "18px",
              letterSpacing: "0.2em",
              color: "#E96A1D",
              fontWeight: 600,
            }}
          >
            <span>BUILD A BRIGHTER TOMORROW</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: "58px",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: "#252525",
              }}
            >
              Ideas deserve more than imagination.
            </div>
            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.45,
                color: "#5A554E",
              }}
            >
              Learn · Create · Celebrate
            </div>
          </div>

          <div
            style={{
              fontSize: "18px",
              color: "#59351F",
              letterSpacing: "0.08em",
            }}
          >
            www.invytra.in
          </div>
        </div>

        <div
          style={{
            width: "400px",
            height: "400px",
            borderRadius: "28px",
            backgroundColor: "#000000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(37, 37, 37, 0.16)",
          }}
        >
          <img
            src={base64Logo}
            alt="INVYTRA"
            width={360}
            height={360}
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
