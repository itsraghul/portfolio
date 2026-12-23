import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PORTRAIT_FACE, PORTRAIT_HALFTONE, PORTRAIT_INK } from "@/constants/portrait";
import { FIELDS } from "@/constants/theme";

export const alt = "Raghul S, founding engineer at Velt";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0b0b0b";

const portrait = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="270 262 1064 1024"><g fill="#fff" fill-rule="evenodd"><path d="${PORTRAIT_FACE}"/></g><g fill="${INK}" fill-rule="evenodd"><path d="${PORTRAIT_INK}"/><path d="${PORTRAIT_HALFTONE}"/><path d="M653 890a22 26 0 0 0 46 0zM846 887a22 26 0 0 0 46 0z"/></g><path d="M638 885l76 2M836 884l70-2" stroke="${INK}" stroke-width="17" stroke-linecap="round"/></svg>`;

/** The hero poster as a share card: the name, with the portrait looking over it. */
export default async function OgImage() {
  // Subset of Mona Sans that holds only the letters used below.
  const font = await readFile(join(process.cwd(), "app/fonts/MonaSans-og.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: FIELDS.vermilion,
          color: INK,
          fontFamily: "Mona Sans",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          width={478}
          height={460}
          src={`data:image/svg+xml;base64,${Buffer.from(portrait).toString("base64")}`}
          style={{ position: "absolute", left: 361, top: 36 }}
        />
        <div style={{ position: "absolute", left: 40, top: 262, display: "flex", fontSize: 32, letterSpacing: "-0.02em" }}>
          Founding
        </div>
        <div style={{ position: "absolute", left: 40, top: 300, display: "flex", fontSize: 32, letterSpacing: "-0.02em" }}>
          engineer at Velt
        </div>
        <div
          style={{
            position: "absolute",
            left: 23,
            bottom: 20,
            display: "flex",
            fontSize: 268,
            lineHeight: 0.8,
            letterSpacing: "-0.03em",
          }}
        >
          RAGHUL
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Mona Sans", data: font, weight: 800 }] }
  );
}
