// Share image shown when the portfolio link is posted on LinkedIn, X, Slack, etc.
// Generated once at build time from the same profile data as the page.
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/data";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // ImageResponse can't read WebP, so the photo is drawn from a PNG/JPEG data URL when available.
  const photo = await loadPhoto();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 80px",
          color: "#e6f1f5",
          background:
            "radial-gradient(ellipse 60% 70% at 75% 30%, rgba(34,211,238,0.28), transparent 70%), linear-gradient(180deg, #071a22, #03090d)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              borderRadius: 999,
              border: "1px solid rgba(34,211,238,0.4)",
              color: "#22d3ee",
              fontSize: 22,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {[...profile.availability.employment, ...profile.availability.workplace].join("  ·  ")}
          </div>
          <div style={{ marginTop: 34, fontSize: 40, color: "#b8c7cd" }}>Hi, I&apos;m</div>
          <div style={{ fontSize: 84, fontWeight: 800, color: "#22d3ee", lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ marginTop: 18, fontSize: 34, fontWeight: 600 }}>{profile.role}</div>
          <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", fontSize: 24, color: "#93abb5" }}>
            {profile.focus.join("  ·  ")}
          </div>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element -- ImageResponse only supports <img>
          <img
            src={photo}
            alt=""
            width={340}
            height={340}
            style={{ borderRadius: 999, objectFit: "cover", objectPosition: "50% 30%", border: "6px solid #22d3ee" }}
          />
        )}
      </div>
    ),
    size
  );
}

async function loadPhoto(): Promise<string | null> {
  for (const name of ["og-photo.png", "og-photo.jpg"]) {
    try {
      const data = await readFile(join(process.cwd(), "public", name));
      return `data:image/${name.endsWith(".png") ? "png" : "jpeg"};base64,${data.toString("base64")}`;
    } catch {
      // try the next format
    }
  }
  return null;
}
