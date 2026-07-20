import { AlertTriangle, CheckCircle2 } from "lucide-react";

export function LegalDeadlineHeroCard() {
  return (
    <div className="rounded-lg bg-[#1e1a2b] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-od-label text-white/35">Prazos da semana</div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[36px] font-extrabold leading-none tracking-[-0.02em] text-white">4 de 7</span>
            <span className="text-sm text-white/35">concluídos</span>
          </div>
        </div>
        <span className="grid size-10 place-items-center rounded-lg border border-violet-400/15 bg-violet-400/10 text-violet-300">
          <CheckCircle2 size={19} strokeWidth={2.2} />
        </span>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.08]">
        <div className="h-full w-[57%] rounded-full bg-od-accent" />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-white/40">57% da agenda jurídica concluída</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fca79b]">
          <AlertTriangle size={12} strokeWidth={2.5} />
          2 vencem hoje
        </span>
      </div>
    </div>
  );
}
