import * as React from "react";

type Stage = "novo" | "contato" | "proposta" | "negociacao" | "ganho" | "perdido";

type Deal = {
  name: string;
  owner: string;
  stage: Stage;
  value: string;
  lastActivity: string;
};

const deals: Deal[] = [
  { name: "Tech Sul", owner: "Alex", stage: "proposta", value: "R$ 18.400", lastActivity: "há 3 dias" },
  { name: "Marina Costa", owner: "Priscila", stage: "ganho", value: "R$ 6.200", lastActivity: "hoje" },
  { name: "Consultoria Prime", owner: "Alex", stage: "negociacao", value: "R$ 24.900", lastActivity: "há 1 semana" },
  { name: "Studio Nova", owner: "Priscila", stage: "contato", value: "R$ 9.750", lastActivity: "há 2 dias" },
  { name: "João da Silva", owner: "Alex", stage: "perdido", value: "—", lastActivity: "há 3 semanas" },
];

const stageLabel: Record<Stage, string> = {
  novo: "Novo",
  contato: "Em contato",
  proposta: "Proposta",
  negociacao: "Negociação",
  ganho: "Ganho",
  perdido: "Perdido",
};

const stageStyle: Record<Stage, { bg: string; fg: string }> = {
  novo: { bg: "rgba(255,255,255,0.06)", fg: "rgba(255,255,255,0.6)" },
  contato: { bg: "rgba(96,165,250,0.14)", fg: "#93c5fd" },
  proposta: { bg: "rgba(139,92,246,0.14)", fg: "#c4b5fd" },
  negociacao: { bg: "rgba(245,158,11,0.14)", fg: "#fcd34d" },
  ganho: { bg: "rgba(23,178,106,0.14)", fg: "#6ee7b0" },
  perdido: { bg: "rgba(240,68,56,0.12)", fg: "#fca79b" },
};

/**
 * Recent deals — client, owner, pipeline stage, value, last activity.
 * Sits directly on the page canvas (no card box) with rows separated only
 * by hairlines, per the "everything's a rectangle" note — a real data table
 * doesn't need its own floating card to read as structured.
 */
export function TopDealsTable() {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-3">
        <h3 className="text-sm font-semibold text-white">Negociações recentes</h3>
        <button type="button" className="text-[12px] font-semibold text-white/50 hover:text-white/80">
          Ver funil completo
        </button>
      </div>
      <div className="grid grid-cols-[1.4fr_1fr_0.9fr_0.8fr_0.9fr] items-center gap-3 pb-2 text-[11px] font-semibold uppercase tracking-wide text-white/40">
        <span>Cliente</span>
        <span>Responsável</span>
        <span>Etapa</span>
        <span className="text-right">Valor</span>
        <span className="text-right">Atividade</span>
      </div>
      <div className="flex flex-col">
        {deals.map((deal) => (
          <div
            key={deal.name}
            className="grid grid-cols-[1.4fr_1fr_0.9fr_0.8fr_0.9fr] items-center gap-3 border-t border-white/[0.06] py-3"
          >
            <span className="truncate text-[13px] font-semibold text-white">{deal.name}</span>
            <div className="flex items-center gap-1.5">
              <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-white/[0.1] text-[9px] font-bold text-white/70">
                {deal.owner.slice(0, 1)}
              </div>
              <span className="truncate text-[12px] text-white/60">{deal.owner}</span>
            </div>
            <span
              className="inline-flex w-fit rounded-md px-2 py-0.5 text-[11px] font-semibold"
              style={{ background: stageStyle[deal.stage].bg, color: stageStyle[deal.stage].fg }}
            >
              {stageLabel[deal.stage]}
            </span>
            <span className="text-right text-[13px] font-semibold text-white/80">{deal.value}</span>
            <span className="text-right text-[12px] text-white/45">{deal.lastActivity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
