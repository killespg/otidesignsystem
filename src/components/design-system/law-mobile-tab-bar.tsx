import { Bot, BriefcaseBusiness, CalendarDays, CircleGauge, Menu } from "lucide-react";

const items = [
  { label: "Início", icon: CircleGauge, active: true },
  { label: "Casos", icon: BriefcaseBusiness },
  { label: "Prazos", icon: CalendarDays, badge: true },
  { label: "Assistente", icon: Bot },
  { label: "Mais", icon: Menu },
];

export function LawMobileTabBar() {
  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t border-white/[0.08] bg-[#0d0b10]/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      {items.map((item) => (
        <button
          type="button"
          key={item.label}
          className={
            "relative flex min-h-16 flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors " +
            (item.active ? "text-violet-300" : "text-white/38")
          }
        >
          <span className={item.active ? "rounded-lg bg-violet-500/15 px-3 py-1" : "px-3 py-1"}>
            <item.icon size={19} strokeWidth={item.active ? 2.4 : 2} />
          </span>
          {item.label}
          {item.badge ? <span className="absolute right-[28%] top-2.5 size-1.5 rounded-full bg-red-400" /> : null}
        </button>
      ))}
    </nav>
  );
}
