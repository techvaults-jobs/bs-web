import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "The Big Sek Group — Building People. Strengthening Businesses. Creating Lasting Impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [regular, italic, sans] = await Promise.all(
    ["Newsreader-Regular.ttf", "Newsreader-Italic.ttf", "Manrope-SemiBold.ttf"].map((f) =>
      readFile(join(process.cwd(), "assets", f)),
    ),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#181f30",
          backgroundImage:
            "radial-gradient(circle at 92% 8%, rgba(185,151,96,0.35), transparent 40%), radial-gradient(circle at 0% 100%, rgba(169,142,193,0.25), transparent 42%)",
          color: "#faf8f4",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 64 64">
            <circle cx="32" cy="13.5" r="6.5" fill="#b99760" />
            <path d="M9.25 57V48a22.75 22.75 0 0 1 45.5 0v9" fill="none" stroke="#faf8f4" strokeWidth="4.5" />
            <path d="M20.25 57V48a11.75 11.75 0 0 1 23.5 0v9" fill="none" stroke="#faf8f4" strokeWidth="4.5" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34 }}>The Big Sek</div>
            <div style={{ fontFamily: "Manrope", fontSize: 14, letterSpacing: 6, color: "#b99760" }}>GROUP</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05, letterSpacing: -1.5 }}>
          <div>Building people.</div>
          <div style={{ display: "flex", gap: 22 }}>
            <span style={{ fontStyle: "italic", color: "#b99760" }}>Strengthening</span>
            <span>businesses.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 40,
            fontFamily: "Manrope",
            fontSize: 20,
            letterSpacing: 3,
            color: "rgba(250,248,244,0.75)",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: "#a98ec1" }} />
            THE RESILIENT SOUL
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 10, height: 10, borderRadius: 99, background: "#4c7b7c" }} />
            SOUTHBRIDGE CONSULTING
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: regular, style: "normal", weight: 400 },
        { name: "Newsreader", data: italic, style: "italic", weight: 400 },
        { name: "Manrope", data: sans, style: "normal", weight: 600 },
      ],
    },
  );
}
