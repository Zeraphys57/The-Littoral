import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** The mark at tab size: a rope horizon on deep water, the brass sun half-risen. */
export default function Icon() {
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
            left: 11,
            top: 14,
            width: 7,
            height: 7,
            borderRadius: 7,
            background: "#B98A4B",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 17,
            height: 5,
            background: "#0B2027",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 17,
            height: 1.5,
            background: "#9A8F73",
          }}
        />
      </div>
    ),
    size,
  );
}
