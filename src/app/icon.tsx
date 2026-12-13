/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default async function Icon() {
  const markBuffer = await readFile(
    path.join(process.cwd(), "public", "brand", "invytra-mark.png")
  );
  const base64Mark = `data:image/png;base64,${markBuffer.toString("base64")}`;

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
          borderRadius: "14px",
          overflow: "hidden",
        }}
      >
        <img
          src={base64Mark}
          alt="Invytra"
          width={52}
          height={52}
          style={{ objectFit: "contain" }}
        />
      </div>
    ),
    { ...size }
  );
}
