import * as React from "react";

type StatItem = {
  label: string;
  value: string | number;
  note?: string;
  noteTone?: "muted" | "warning";
};

const noteColor: Record<NonNullable<StatItem["noteTone"]>, string> = {
  muted: "text-white/45",
  warning: "text-[#fca79b]",
};

/**
 * Quiet, truly compact secondary stats — a single slim row of label/value
 * pairs, no card box, no icon badge. Deliberately less visual weight than
 * RevenueHeroCard: these numbers matter, but shouldn't compete for
 * attention or eat a full-height panel for two numbers.
 */
export function SecondaryStatsStrip({ items, className }: { items: StatItem[]; className?: string }) {
  return (
    <div className={`flex items-center divide-x divide-white/[0.08] rounded-lg bg-[#1e1a2b] px-5 py-3 ${className ?? ""}`}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-1 items-baseline gap-2 pl-5 first:pl-0">
          <span className="text-lg font-bold text-white">{item.value}</span>
          <span className="text-[12px] font-medium text-white/45">{item.label}</span>
          {item.note ? (
            <span className={`ml-auto text-[11px] font-medium ${noteColor[item.noteTone ?? "muted"]}`}>
              {item.note}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
