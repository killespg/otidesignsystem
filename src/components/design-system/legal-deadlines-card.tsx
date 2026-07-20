import { AlertTriangle, CalendarDays } from "lucide-react";

const deadlines = [
  { caseName: "Mariana Lopes × Grupo Atlas", task: "Audiência inicial", when: "Hoje, 10:30" },
  { caseName: "Construtora Vale × Município", task: "Protocolar contestação", when: "Hoje, 17:00" },
  { caseName: "Inventário de Paulo Nogueira", task: "Enviar documentos ao perito", when: "Amanhã, 12:00" },
  { caseName: "Comercial Vértice × Banco União", task: "Revisar réplica", when: "21 jul, 16:00" },
];

export function LegalDeadlinesCard() {
  return (
    <div className="rounded-lg bg-[#1e1a2b] p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-white">Próximos prazos</h3>
        <button type="button" className="text-[11px] font-semibold text-white/45 hover:text-white/80">Ver agenda</button>
      </div>
      <div className="flex flex-col">
        {deadlines.map((deadline, index) => (
          <div key={`${deadline.caseName}-${deadline.when}`} className="flex items-center justify-between gap-3 border-t border-white/[0.06] py-3 first:border-t-0 first:pt-0">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-white">{deadline.caseName}</p>
              <p className="truncate text-[12px] text-white/50">{deadline.task}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {index < 2 ? <AlertTriangle size={12} className="text-[#fb7767]" /> : <CalendarDays size={12} className="text-white/35" />}
              <span className={`text-[12px] font-medium ${index < 2 ? "text-[#fb7767]" : "text-white/50"}`}>{deadline.when}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
