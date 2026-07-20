import { AlertTriangle } from "lucide-react";

const cases = [
  { client: "Mariana Lopes", area: "Trabalhista", owner: "Marina", status: "Em andamento", tone: "brand", next: "Hoje, 10:30", urgent: true },
  { client: "Construtora Vale", area: "Cível", owner: "Carlos", status: "Em andamento", tone: "brand", next: "Hoje, 17:00", urgent: true },
  { client: "Paulo Nogueira", area: "Família", owner: "Aline", status: "Aguardando", tone: "warning", next: "Amanhã, 12:00", urgent: false },
  { client: "Comercial Vértice", area: "Empresarial", owner: "Marina", status: "Em análise", tone: "neutral", next: "21 jul, 16:00", urgent: false },
];

const statusStyle: Record<string, string> = {
  brand: "bg-violet-400/15 text-violet-200",
  warning: "bg-amber-400/15 text-amber-200",
  neutral: "bg-white/[0.06] text-white/55",
};

export function LegalCasesTable() {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-3">
        <div>
          <h3 className="text-sm font-semibold text-white">Casos em acompanhamento</h3>
          <p className="mt-1 text-[11px] text-white/40">Ordenados pelo próximo compromisso</p>
        </div>
        <button type="button" className="text-[12px] font-semibold text-white/50 hover:text-white/80">Ver 48 casos</button>
      </div>
      <div className="hidden grid-cols-[1.4fr_.75fr_1fr_.9fr_1fr] items-center gap-3 pb-2 text-[11px] font-semibold uppercase tracking-wide text-white/40 sm:grid">
        <span>Cliente</span><span>Área</span><span>Responsável</span><span>Situação</span><span className="text-right">Próximo prazo</span>
      </div>
      <div className="flex flex-col">
        {cases.map((item) => (
          <div key={item.client} className="grid gap-3 border-t border-white/[0.06] py-3 sm:grid-cols-[1.4fr_.75fr_1fr_.9fr_1fr] sm:items-center">
            <span className="truncate text-[13px] font-semibold text-white">{item.client}</span>
            <span className="text-[12px] text-white/50">{item.area}</span>
            <div className="flex items-center gap-1.5"><span className="grid size-5 place-items-center rounded-full bg-white/[0.1] text-[9px] font-bold text-white/70">{item.owner[0]}</span><span className="text-[12px] text-white/60">{item.owner}</span></div>
            <span className={`w-fit rounded-md px-2 py-0.5 text-[11px] font-semibold ${statusStyle[item.tone]}`}>{item.status}</span>
            <span className={`flex items-center justify-start gap-1.5 text-[12px] sm:justify-end ${item.urgent ? "font-semibold text-[#fb7767]" : "text-white/45"}`}>{item.urgent ? <AlertTriangle size={12} /> : null}{item.next}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
