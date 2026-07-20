import * as React from "react";
import { Panel } from "./panel";

type Swatch = { label: string; bg: string; fg: string; border?: string };

const lightSwatches: Swatch[] = [
  { label: "bg", bg: "#faf9f8", fg: "#8a8490", border: "#ece9ee" },
  { label: "surface", bg: "#ffffff", fg: "#8a8490", border: "#ece9ee" },
  { label: "texto", bg: "#151316", fg: "#faf9f8" },
  { label: "texto 2", bg: "#6b6570", fg: "#fff" },
  { label: "acento 500", bg: "#5c22e8", fg: "#fff" },
  { label: "acento 700", bg: "#4818b8", fg: "#fff" },
  { label: "sucesso", bg: "oklch(0.65 0.19 150)", fg: "#0d1f14" },
  { label: "alerta", bg: "oklch(0.7 0.17 55)", fg: "#241203" },
];

const darkSwatches: Swatch[] = [
  { label: "bg", bg: "#0f0d11", fg: "#a39da8", border: "#2a262e" },
  { label: "surface", bg: "#1c191e", fg: "#a39da8", border: "#2a262e" },
  { label: "texto", bg: "#faf9f8", fg: "#151316" },
  { label: "texto 2", bg: "#a39da8", fg: "#151316" },
  { label: "acento 400", bg: "#8b5cf6", fg: "#151316" },
  { label: "acento 600", bg: "#6d3ef0", fg: "#fff" },
  { label: "sucesso", bg: "oklch(0.72 0.18 150)", fg: "#0d1f14" },
  { label: "alerta", bg: "oklch(0.74 0.16 55)", fg: "#241203" },
];

function SwatchGrid({ label, swatches, dark }: { label: string; swatches: Swatch[]; dark?: boolean }) {
  return (
    <Panel
      className="p-6"
      style={dark ? { background: "#151316", borderColor: "#2a262e" } : undefined}
    >
      <div
        className="mb-4 text-od-label"
        style={{ color: dark ? "#a39da8" : "var(--od-text-3)" }}
      >
        {label}
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {swatches.map((s) => (
          <div
            key={s.label}
            className="flex h-16 items-end rounded-[10px] p-1.5 text-[10px]"
            style={{
              background: s.bg,
              color: s.fg,
              border: s.border ? `1px solid ${s.border}` : undefined,
            }}
          >
            {s.label}
          </div>
        ))}
      </div>
    </Panel>
  );
}

/** Light/dark palette grids — brand accent + neutral scale, inverted. */
export function ColorSwatches() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <SwatchGrid label="Claro" swatches={lightSwatches} />
      <SwatchGrid label="Escuro" swatches={darkSwatches} dark />
    </div>
  );
}
