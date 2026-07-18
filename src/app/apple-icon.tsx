import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The same mark with room to breathe for the home screen. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B2027",
          display: "flex",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 62,
            top: 79,
            width: 38,
            height: 38,
            borderRadius: 38,
            background: "#B98A4B",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 97,
            height: 28,
            background: "#0B2027",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 97,
            height: 4,
            background: "#9A8F73",
          }}
        />
      </div>
    ),
    size,
  );
}
