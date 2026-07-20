import * as React from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Panel } from "./panel";

type MetricCardProps = {
  label: string;
  value: string;
  trend?: string;
  delay?: number;
  className?: string;
};

/** Metric card — big number, uppercase label, optional trend line. */
export function MetricCard({ label, value, trend, delay = 0, className }: MetricCardProps) {
  return (
    <Panel
      className={cn("animate-fade-up p-5", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-od-label text-od-text-3">{label}</div>
      <div className="mt-2 text-[30px] font-extrabold tracking-[-0.01em] text-od-text">
        {value}
      </div>
      {trend ? (
        <div className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-od-success-fg">
          <ArrowUp className="size-2.5" strokeWidth={3} />
          {trend}
        </div>
      ) : null}
    </Panel>
  );
}

type AiHighlightCardProps = {
  eyebrow: string;
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

/** Accent-filled highlight card used for the AI co-pilot's suggestion. */
export function AiHighlightCard({ eyebrow, children, delay = 0, className }: AiHighlightCardProps) {
  return (
    <div
      className={cn(
        "animate-fade-up rounded-xl bg-od-accent p-5 text-white",
        className
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-od-label text-[#d8c9fa]">{eyebrow}</div>
      <div className="mt-2 text-[15px] font-medium leading-normal">{children}</div>
    </div>
  );
}

type IconMetricAccent = "brand" | "success" | "warning" | "danger" | "info";

const iconMetricAccentStyles: Record<
  IconMetricAccent,
  { badgeBg: string; badgeBorder: string; iconColor: string; trendBg: string; trendColor: string }
> = {
  brand: {
    badgeBg: "rgba(139,92,246,0.12)",
    badgeBorder: "rgba(139,92,246,0.3)",
    iconColor: "#a78bfa",
    trendBg: "rgba(139,92,246,0.15)",
    trendColor: "#c4b5fd",
  },
  success: {
    badgeBg: "rgba(23,178,106,0.12)",
    badgeBorder: "rgba(23,178,106,0.3)",
    iconColor: "#3dd68c",
    trendBg: "rgba(23,178,106,0.15)",
    trendColor: "#6ee7b0",
  },
  warning: {
    badgeBg: "rgba(245,158,11,0.12)",
    badgeBorder: "rgba(245,158,11,0.3)",
    iconColor: "#fbbf24",
    trendBg: "rgba(245,158,11,0.15)",
    trendColor: "#fcd34d",
  },
  danger: {
    badgeBg: "rgba(240,68,56,0.12)",
    badgeBorder: "rgba(240,68,56,0.3)",
    iconColor: "#fb7767",
    trendBg: "rgba(240,68,56,0.15)",
    trendColor: "#fca79b",
  },
  info: {
    badgeBg: "rgba(59,130,246,0.12)",
    badgeBorder: "rgba(59,130,246,0.3)",
    iconColor: "#60a5fa",
    trendBg: "rgba(59,130,246,0.15)",
    trendColor: "#93c5fd",
  },
};

type IconMetricCardProps = {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; style?: React.CSSProperties }>;
  label: string;
  value: string | number;
  trend?: string;
  accent?: IconMetricAccent;
  className?: string;
};

/**
 * Elevated dark metric card — icon in a tinted/outlined badge, big value,
 * label, optional colored trend pill. Always dark regardless of app theme,
 * matching the always-dark treatment already used by Hero/SpotlightCard/
 * AiComposer, and meant to live on DashboardShell's dark canvas.
 */
export function IconMetricCard({ icon: Icon, label, value, trend, accent = "brand", className }: IconMetricCardProps) {
  const s = iconMetricAccentStyles[accent];
  return (
    <div className={cn("rounded-lg bg-[#1e1a2b] p-5", className)}>
      <div
        className="mb-4 flex size-11 items-center justify-center rounded-lg border"
        style={{ background: s.badgeBg, borderColor: s.badgeBorder }}
      >
        <Icon size={20} strokeWidth={2} style={{ color: s.iconColor }} />
      </div>
      <div className="text-2xl font-extrabold tracking-[-0.01em] text-white">{value}</div>
      <div className="mt-1 text-xs font-medium text-white/45">{label}</div>
      {trend ? (
        <div
          className="mt-3 inline-flex rounded-md px-2 py-1 text-[11px] font-semibold"
          style={{ background: s.trendBg, color: s.trendColor }}
        >
          {trend}
        </div>
      ) : null}
    </div>
  );
}

type PastelAccent = "brand" | "success" | "warning" | "info";

const pastelStyles: Record<PastelAccent, { cardBg: string; badgeBg: string; trendColor: string }> = {
  brand: { cardBg: "#f3e8ff", badgeBg: "#a855f7", trendColor: "#9333ea" },
  success: { cardBg: "#d1fae5", badgeBg: "#10b981", trendColor: "#059669" },
  warning: { cardBg: "#fef3c7", badgeBg: "#f59e0b", trendColor: "#b45309" },
  info: { cardBg: "#dbeafe", badgeBg: "#3b82f6", trendColor: "#2563eb" },
};

type PastelStatCardProps = {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; style?: React.CSSProperties }>;
  label: string;
  value: string | number;
  trend?: string;
  accent?: PastelAccent;
  className?: string;
};

/**
 * Light pastel KPI card — solid-color circular icon badge on a soft tinted
 * background, dark bold value, muted label, colored trend line. Deliberately
 * breaks from the always-dark card language (IconMetricCard) on purpose —
 * this is the "CRM Hq Admin"-style light-cards-on-a-dark-canvas pattern the
 * user asked to match faithfully.
 */
export function PastelStatCard({ icon: Icon, label, value, trend, accent = "brand", className }: PastelStatCardProps) {
  const s = pastelStyles[accent];
  return (
    <div className={cn("rounded-2xl p-5", className)} style={{ background: s.cardBg }}>
      <div
        className="mb-4 flex size-10 items-center justify-center rounded-full"
        style={{ background: s.badgeBg }}
      >
        <Icon size={18} strokeWidth={2} style={{ color: "#ffffff" }} />
      </div>
      <div className="text-2xl font-extrabold tracking-[-0.01em] text-[#1e1a2b]">{value}</div>
      <div className="mt-1 text-xs font-medium text-[#1e1a2b]/60">{label}</div>
      {trend ? (
        <div className="mt-2 text-[11px] font-semibold" style={{ color: s.trendColor }}>
          {trend}
        </div>
      ) : null}
    </div>
  );
}
