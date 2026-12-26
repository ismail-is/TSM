import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#010B2F",
          color: "#FFFFFF",
          borderRadius: "6px",
          fontFamily: "sans-serif",
          fontWeight: 700,
          fontStyle: "italic",
          fontSize: "13px",
          letterSpacing: "-0.04em",
          borderBottom: "3px solid #F80203",
        }}
      >
        TSM
      </div>
    ),
    { ...size }
  );
}
