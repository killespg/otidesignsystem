import * as React from "react";
import { Panel } from "./panel";

/** Type scale sample — display, title, subtitle, body, label. */
export function TypeScale() {
  return (
    <Panel className="flex flex-col gap-[18px] p-8">
      <div className="text-display text-od-text">Aa — Display 44/800</div>
      <div className="text-od-title text-od-text">Aa — Título 28/700</div>
      <div className="text-od-subtitle text-od-text">Aa — Subtítulo 18/600</div>
      <div className="text-od-body text-od-text-2">
        Aa — Corpo 15/400, altura de linha 1.6, para parágrafos e descrições.
      </div>
      <div className="text-od-label text-od-text-3">Aa — Rótulo 12/600 uppercase</div>
    </Panel>
  );
}
