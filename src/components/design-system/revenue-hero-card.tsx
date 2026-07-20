import * as React from "react";
import { ArrowUpRight } from "lucide-react";

type RevenueHeroCardProps = {
  label: string;
  value: string;
  goal: string;
  percent: number;
  trend: string;
  className?: string;
};

/**
 * Primary hero metric — revenue vs. goal, with a compact linear progress
 * bar instead of a radial gauge (a gauge burns a lot of space to show one
 * number; a bar reads at a glance and leaves room for the goal + trend).
 * Meant to be visually the largest, most prominent card on the dashboard —
 * unequal emphasis on purpose, since revenue/goal is the metric that
 * actually matters most.
 */
export function RevenueHeroCard({ label, value, goal, percent, trend, className }: RevenueHeroCardProps) {
  return (
    <div className={`rounded-lg bg-[#1e1a2b] p-6 ${className ?? ""}`}>
      <div className="text-od-label text-white/35">{label}</div>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-[36px] font-extrabold leading-none tracking-[-0.01em] text-white">{value}</span>
        <span className="text-sm text-white/35">de {goal} de meta</span>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className="h-full rounded-full bg-od-accent"
          style={{ width: `${Math.min(percent, 100)}%` }}
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <span className="text-xs font-medium text-white/40">{percent}% da meta atingida</span>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3dd68c]">
          <ArrowUpRight size={12} strokeWidth={2.5} />
          {trend}
        </span>
      </div>
    </div>
  );
}
