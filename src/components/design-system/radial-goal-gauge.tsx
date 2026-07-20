import * as React from "react";

const RADIUS = 80;
const ARC_LENGTH = Math.PI * RADIUS;

type RadialGoalGaugeProps = {
  value: number;
  label: string;
  sublabel?: string;
};

/** Semi-circle progress gauge (pure SVG, no chart library) — meta do mês. */
export function RadialGoalGauge({ value, label, sublabel }: RadialGoalGaugeProps) {
  const offset = ARC_LENGTH * (1 - value / 100);

  return (
    <div className="rounded-2xl bg-[#1e1a2b] p-5">
      <h3 className="mb-1 text-sm font-semibold text-white">{label}</h3>
      {sublabel ? <p className="mb-2 text-[11px] text-white/40">{sublabel}</p> : null}
      <div className="relative mx-auto mt-2 w-full max-w-[220px]">
        <svg viewBox="0 0 200 110" className="w-full">
          <path
            d="M 20 90 A 80 80 0 0 1 180 90"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 20 90 A 80 80 0 0 1 180 90"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={ARC_LENGTH}
            strokeDashoffset={offset}
          />
          <defs>
            <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5c22e8" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-1">
          <span className="text-3xl font-extrabold text-white">{value}%</span>
        </div>
      </div>
    </div>
  );
}
