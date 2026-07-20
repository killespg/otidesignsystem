"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Realistic-looking data: real months have dips, not a smooth monotonic
// climb — Mar and Jul are down from the month before, matching how actual
// sales data moves.
const data = [
  { month: "Jan", value: 142, previous: 118 },
  { month: "Fev", value: 168, previous: 132 },
  { month: "Mar", value: 151, previous: 145 },
  { month: "Abr", value: 190, previous: 150 },
  { month: "Mai", value: 176, previous: 168 },
  { month: "Jun", value: 214, previous: 174 },
  { month: "Jul", value: 163, previous: 182 },
  { month: "Ago", value: 232, previous: 188 },
  { month: "Set", value: 198, previous: 201 },
  { month: "Out", value: 248, previous: 206 },
  { month: "Nov", value: 227, previous: 219 },
  { month: "Dez", value: 268, previous: 228 },
];

const GOAL = 250;

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; dataKey: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const current = payload.find((p) => p.dataKey === "value")?.value;
  const previous = payload.find((p) => p.dataKey === "previous")?.value;
  return (
    <div className="rounded-lg border border-white/10 bg-[#1e1a2b] px-3 py-2 text-xs shadow-lg">
      <div className="mb-1 font-semibold text-white/60">{label}</div>
      <div className="font-bold text-white">R$ {current} mil</div>
      {previous != null ? <div className="text-white/40">Ano anterior: R$ {previous} mil</div> : null}
    </div>
  );
}

/** Revenue trend over the year — gradient area chart with a Y-axis scale, a goal reference line, and a previous-year comparison, via recharts. */
export function RevenueAreaChart() {
  return (
    <div className="rounded-lg bg-[#1e1a2b] p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Faturamento ao longo do ano</h3>
          <p className="text-[11px] text-white/50">Em milhares de reais — meta de R$ {GOAL} mil/mês</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-medium text-white/50">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#a78bfa]" /> Este ano
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full border border-white/30" /> Ano anterior
          </span>
        </div>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.07)" />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              width={36}
              tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
              tickFormatter={(v) => `${v}`}
            />
            <ReferenceLine
              y={GOAL}
              stroke="rgba(255,255,255,0.35)"
              strokeDasharray="4 4"
              label={{ value: "Meta", position: "insideTopRight", fill: "rgba(255,255,255,0.5)", fontSize: 10 }}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: "rgba(255,255,255,0.15)" }} />
            <Line
              type="monotone"
              dataKey="previous"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#a78bfa"
              strokeWidth={2}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
