import { ImageResponse } from "next/og";
import { BUSINESS } from "@/data/business";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#010B2F",
          color: "#FFFFFF",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "6px",
              backgroundColor: "#F80203",
              borderRadius: "4px",
            }}
          />
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#E4ECFF",
            }}
          >
            TSM TRAVELS · TAXI SERVICES MANGALORE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h1
            style={{
              fontSize: "64px",
              fontWeight: 700,
              fontStyle: "italic",
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Taxi Service in Mangalore, Day and Night
          </h1>
          <p
            style={{
              fontSize: "28px",
              color: "#D8E0EE",
              margin: 0,
              lineHeight: 1.4,
            }}
          >
            Airport (IXE) pickups, outstation cabs, Innova, Tempo Traveller &
            bus hire.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #022C82",
            paddingTop: "28px",
            fontSize: "24px",
          }}
        >
          <span style={{ fontWeight: 700, color: "#FFFFFF" }}>
            Call / WhatsApp: {BUSINESS.phoneDisplay} (24/7)
          </span>
          <span style={{ color: "#D8E0EE" }}>Hampankatta, Mangalore 575001</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
