"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "Jan", active: 34, closed: 5 },
  { month: "Fev", active: 38, closed: 7 },
  { month: "Mar", active: 36, closed: 6 },
  { month: "Abr", active: 41, closed: 9 },
  { month: "Mai", active: 39, closed: 8 },
  { month: "Jun", active: 45, closed: 11 },
  { month: "Jul", active: 48, closed: 9 },
];

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; dataKey: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const current = payload.find((item) => item.dataKey === "active")?.value;
  const closed = payload.find((item) => item.dataKey === "closed")?.value;
  return (
    <div className="rounded-lg border border-white/10 bg-[#1e1a2b] px-3 py-2 text-xs shadow-lg">
      <div className="mb-1 font-semibold text-white/60">{label}</div>
      <div className="font-bold text-white">{current} casos ativos</div>
      <div className="text-white/40">{closed} encerrados no mês</div>
    </div>
  );
}

export function LegalCaseChart() {
  return (
    <div className="rounded-lg bg-[#1e1a2b] p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Carteira de casos</h3>
          <p className="text-[11px] text-white/50">Evolução dos casos ativos e encerrados em 2026</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-medium text-white/50">
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-[#a78bfa]" /> Ativos</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full border border-white/30" /> Encerrados</span>
        </div>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <defs>
              <linearGradient id="legalCasesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.07)" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} width={34} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: "rgba(255,255,255,0.15)" }} />
            <Line type="monotone" dataKey="closed" stroke="rgba(255,255,255,0.32)" strokeWidth={1.5} strokeDasharray="3 3" dot={false} />
            <Area type="monotone" dataKey="active" stroke="#a78bfa" strokeWidth={2} fill="url(#legalCasesGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
