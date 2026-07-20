import * as React from "react";
import { AlertTriangle } from "lucide-react";

type Reminder = {
  client: string;
  task: string;
  when: string;
  overdue?: boolean;
};

const reminders: Reminder[] = [
  { client: "João da Silva", task: "Ligar sobre proposta", when: "Hoje, 10:00" },
  { client: "Tech Sul", task: "Enviar contrato", when: "Hoje, 14:30" },
  { client: "Consultoria Prime", task: "Retornar e-mail", when: "Ontem, 16:00", overdue: true },
  { client: "Freelab", task: "Confirmar reunião", when: "Amanhã, 09:00" },
];

/**
 * Real upcoming reminders — client, task, and when, with overdue called out.
 * Replaces a generic weekly-activity bar chart with the actual thing a
 * solo-seller opens the CRM to check: who do I need to call, and when.
 */
export function UpcomingReminders() {
  return (
    <div className="rounded-lg bg-[#1e1a2b] p-5">
      <h3 className="mb-4 text-sm font-semibold text-white">Próximos lembretes</h3>
      <div className="flex flex-col">
        {reminders.map((r) => (
          <div
            key={`${r.client}-${r.when}`}
            className="flex items-center justify-between gap-3 border-t border-white/[0.06] py-3 first:border-t-0 first:pt-0"
          >
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold text-white">{r.client}</p>
              <p className="truncate text-[12px] text-white/50">{r.task}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {r.overdue ? <AlertTriangle size={12} className="text-[#fb7767]" /> : null}
              <span className={`text-[12px] font-medium ${r.overdue ? "text-[#fb7767]" : "text-white/50"}`}>
                {r.when}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
