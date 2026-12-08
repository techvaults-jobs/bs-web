import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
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
        }}
      >
        <svg width="112" height="112" viewBox="0 0 64 64">
            <circle cx="32" cy="13.5" r="6.5" fill="#b99760" />
            <path d="M9.25 57V48a22.75 22.75 0 0 1 45.5 0v9" fill="none" stroke="#faf8f4" strokeWidth="4.5" />
            <path d="M20.25 57V48a11.75 11.75 0 0 1 23.5 0v9" fill="none" stroke="#faf8f4" strokeWidth="4.5" />
          </svg>
      </div>
    ),
    { ...size },
  );
}
