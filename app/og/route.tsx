import { ImageResponse } from "next/og";
import { BRAND_MARK_PNG } from "@/lib/brand-mark-data";

/**
 * Branded share images.
 *   /og?title=...               1200x630 Open Graph / Twitter card
 *   /og?title=...&format=pin    1000x1500 Pinterest pin
 * Optional: &kicker=Free%20Printable (small label above the title)
 */

export const runtime = "edge";

const NAVY = "#1B3499";
const SKY = "#7FA8D8";
const PAPER = "#FBFCFF";

/** Fetch a Mulish weight as TTF from Google Fonts (satori cannot read woff2). */
async function loadMulish(weight: number): Promise<ArrayBuffer | null> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Mulish:wght@${weight}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "Free Handwriting Worksheets and Printables").slice(0, 110);
  const kicker = (searchParams.get("kicker") || "Free · Printable · No signup").slice(0, 40);
  const pin = searchParams.get("format") === "pin";

  const width = pin ? 1000 : 1200;
  const height = pin ? 1500 : 630;
  const titleSize = pin ? (title.length > 60 ? 76 : 88) : title.length > 60 ? 58 : 68;
  const lineGap = pin ? 64 : 48;
  const [bold, regular] = await Promise.all([loadMulish(800), loadMulish(500)]);
  const fonts = [
    ...(bold ? [{ name: "Mulish", data: bold, weight: 800 as const, style: "normal" as const }] : []),
    ...(regular ? [{ name: "Mulish", data: regular, weight: 500 as const, style: "normal" as const }] : []),
  ];
  const lines = Array.from({ length: Math.floor(height / lineGap) }, (_, i) => i);

  return new ImageResponse(
    (
      <div
        style={{
          width,
          height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          position: "relative",
          padding: pin ? "90px 80px" : "56px 72px",
          fontFamily: fonts.length ? "Mulish" : "sans-serif",
        }}
      >
        {/* Ruled-paper background: faint blue lines and a red margin */}
        {lines.map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: (i + 1) * lineGap,
              height: 2,
              background: "#E3EAF6",
            }}
          />
        ))}
        <div style={{ position: "absolute", top: 0, bottom: 0, left: pin ? 56 : 44, width: 3, background: "#F4B4B4" }} />

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BRAND_MARK_PNG} width={pin ? 110 : 84} height={pin ? 110 : 84} alt="" />
          <div style={{ display: "flex", fontSize: pin ? 50 : 40, fontWeight: 800, letterSpacing: -1 }}>
            <span style={{ color: "#0F172A" }}>Handwriting</span>
            <span style={{ color: NAVY }}>Maker</span>
          </div>
        </div>

        {/* Title */}
        <div style={{ display: "flex", flexDirection: "column", gap: pin ? 34 : 22 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: NAVY,
              color: "white",
              fontSize: pin ? 34 : 26,
              fontWeight: 700,
              padding: pin ? "12px 28px" : "8px 20px",
              borderRadius: 999,
            }}
          >
            {kicker}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 800,
              color: "#0F172A",
              lineHeight: 1.12,
              letterSpacing: -1.5,
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", height: pin ? 10 : 8, width: pin ? 260 : 220, background: SKY, borderRadius: 8 }} />
        </div>

        {/* Footer */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: pin ? 34 : 26, color: "#334155" }}>
          <span style={{ fontWeight: 700, color: NAVY }}>handwritingmaker.com</span>
          <span>Print-ready PDF</span>
        </div>
      </div>
    ),
    {
      width,
      height,
      ...(fonts.length ? { fonts } : {}),
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" },
    }
  );
}
