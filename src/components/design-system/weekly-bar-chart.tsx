import * as React from "react";

const week = [
  { label: "Seg", value: 4 },
  { label: "Ter", value: 7 },
  { label: "Qua", value: 3 },
  { label: "Qui", value: 9 },
  { label: "Sex", value: 6 },
  { label: "Sáb", value: 10 },
  { label: "Dom", value: 5 },
];

/** Small CSS-only bar chart — vendas fechadas por dia da semana. */
export function WeeklyBarChart() {
  const max = Math.max(...week.map((d) => d.value));

  return (
    <div className="rounded-2xl bg-[#1e1a2b] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">Atividade da semana</h3>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-white/40">
          <span className="size-1.5 rounded-full bg-od-accent" />
          Fechadas
        </span>
      </div>
      <div className="flex h-32 gap-2.5">
        {week.map((d) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-md bg-gradient-to-t from-od-accent to-[#a78bfa]"
                style={{ height: `${(d.value / max) * 100}%` }}
              />
            </div>
            <span className="text-[10px] font-medium text-white/40">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
