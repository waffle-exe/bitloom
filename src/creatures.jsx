import React, { useState } from "react";
import { Pause, Play } from "lucide-react";

const crew = [
  [
    "Sprout",
    "#55b69a",
    [
      "...xx...xx....",
      "...xgxxxgx....",
      "....xxgxx.....",
      "......x.......",
      "....xxxxx.....",
      "...xfffffx....",
      "..xfffpfpfx...",
      "..xfffpfpfx...",
      ".xffhffffhfx..",
      ".xfffssffffx..",
      "..xxxxxxxxx...",
    ],
  ],
  [
    "Pip",
    "#98a4ff",
    [
      "..xx.....xx...",
      "..xfx...xfx...",
      "..xffxxxxfx...",
      "..xfffffffxx..",
      "..xfffpfpffx..",
      "x.xfffpfpffx..",
      "x.xffhfffhfx..",
      "xxxffffwfffx..",
      ".xxsffwwwffx..",
      "..xsffwwwffx..",
      "...xxxxxxxx...",
    ],
  ],
  [
    "Byte",
    "#60bade",
    [
      "..............",
      "...x.....x....",
      "....x...x.....",
      "...xxxxxxx....",
      "..xfffffffx...",
      ".xxffpfpffxx..",
      "xxfffpfpfffxx.",
      "xfhfffffffhfx.",
      "x.xfffffffx.x.",
      "..xsssssssx...",
      "...xxxxxxx....",
    ],
  ],
  [
    "Mochi",
    "#ec92b5",
    [
      "...xx..xx.....",
      "..xffxxffx....",
      "..xfhxxfhx....",
      "..xfhxxfhx....",
      "..xffxxffx....",
      "..xxxxxxxxx...",
      "..xfffpfpffx..",
      "..xfffpfpffx..",
      ".xxffhfffhfx..",
      "xwxsfwwwwfsx..",
      ".xxxxxxxxxx...",
    ],
  ],
  [
    "Finch",
    "#e7cf60",
    [
      ".....xx.......",
      "....xfx.xx....",
      "....xfxfx.....",
      "...xxxxxxx....",
      "..xfffffffx...",
      "..xfffpfpfx...",
      "xxxfffwwffxxx.",
      ".xsfhhffhhx...",
      "..xsfwwwwfx...",
      "..xsswwwwsx...",
      "...xxxxxxx....",
    ],
  ],
  [
    "Pixel",
    "#b88de8",
    [
      ".....xxxx.....",
      "...xxwwffxx...",
      "..xfffffffwx..",
      ".xfwwffwwfffx.",
      ".xfwwffwwfffx.",
      "xssffssssffssx",
      "xxxxxxxxxxxxxx",
      "...xwwwwwwx...",
      "...xwwpwpwx...",
      "...xwhwwwhx...",
      "...xxxxxxxx...",
    ],
  ],
];
const colors = {
  x: "#19262c",
  p: "#14212a",
  h: "#ffb6c5",
  w: "#fff9ee",
  g: "#80cc68",
  s: "rgba(20,40,60,.27)",
};
function Friend({ entry: [name, color, pixels], index }) {
  const [count, set] = useState(0);
  return (
    <div
      className="lane"
      style={{
        "--pace": [14, 19, 12, 17, 15, 18][index] + "s",
        "--offset": [-3, -13, -2, -11, -2, -12][index] + "s",
      }}
    >
      <button
        className="walker"
        onClick={() => set((n) => n + 1)}
        aria-label={"Make " + name + " jump"}
        title={name}
      >
        <span className="turn">
          <span key={count} className={count ? "hopping" : ""}>
            {count > 0 && (
              <svg className="heart" viewBox="0 0 9 8" aria-hidden="true">
                <path
                  fill="#eb6084"
                  d="M1 0H4V1H5V0H8V1H9V4H8V5H7V6H6V7H5V8H4V7H3V6H2V5H1V4H0V1H1Z"
                />
              </svg>
            )}
            <svg
              className="pet"
              viewBox="0 0 14 13"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <g className="bounce">
                {pixels.map((row, y) =>
                  Array.from(row, (c, x) =>
                    c === "." ? null : (
                      <rect
                        key={x + "-" + y}
                        x={x}
                        y={y}
                        width="1"
                        height="1"
                        fill={c === "s" ? color : colors[c] || color}
                        style={
                          c === "s" ? { filter: "brightness(.74)" } : undefined
                        }
                      />
                    ),
                  ),
                )}
              </g>
              <path
                className="feet"
                d="M4 11h2v2H3v-1h1zm4 0h2v1h1v1H8z"
                fill="#19262c"
              />
            </svg>
          </span>
        </span>
      </button>
    </div>
  );
}
export default function Creatures() {
  const [paused, pause] = useState(() => {
    try {
      const value = localStorage.getItem("bitloom-paused");
      if (value !== null) return value === "true";
    } catch {}
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  return (
    <div
      className={"garden" + (paused ? " paused" : "")}
      role="group"
      aria-label="Pixel creatures"
    >
      <div className="field">
        {crew.map((entry, index) => (
          <Friend key={entry[0]} entry={entry} index={index} />
        ))}
      </div>
      <button
        className="pause"
        aria-label={(paused ? "Play" : "Pause") + " creature animation"}
        title={paused ? "Play" : "Pause"}
        onClick={() => {
          try {
            localStorage.setItem("bitloom-paused", String(!paused));
          } catch {}
          pause(!paused);
        }}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
