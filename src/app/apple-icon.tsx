import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const italic = await readFile(join(process.cwd(), "assets/Newsreader-Italic.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#181f30",
          color: "#b99760",
          fontFamily: "Newsreader",
          fontStyle: "italic",
          fontSize: 92,
          paddingBottom: 12,
        }}
      >
        bs
      </div>
    ),
    { ...size, fonts: [{ name: "Newsreader", data: italic, style: "italic", weight: 400 }] },
  );
}
