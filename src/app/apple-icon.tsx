/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default async function AppleIcon() {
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#000000",
        }}
      >
        <img
          src={base64Logo}
          alt="Invytra"
          width={168}
          height={168}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    { ...size }
  );
}
