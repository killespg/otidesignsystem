import * as React from "react";
import { Bell, Check, Clock, MessageCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Panel } from "./panel";
import { IconMetricCard } from "./metric-card";
import { MobileTabBar } from "./mobile-tab-bar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { LogoMark } from "./logo";

const navItems = [
  "Dashboard",
  "Contatos",
  "Funil de vendas",
  "Lembretes",
  "Sócio-Assistente",
];

/** Dark sidebar nav — fixed width, active item filled with the accent. Desktop only; mobile gets MobileTabBar instead. */
export function Sidebar({ active = "Dashboard" }: { active?: string }) {
  return (
    <div className="hidden w-[180px] shrink-0 flex-col gap-0.5 bg-[#120f1c] p-[20px_14px] md:flex">
      <div className="mb-[18px] flex items-center gap-2 px-2">
        <LogoMark size={20} className="shrink-0" />
        <span className="text-[15px] font-extrabold text-white">OtimizIA</span>
      </div>
      {navItems.map((item) => (
        <div
          key={item}
          className={cn(
            "rounded-lg px-2.5 py-2.5 text-[13px] font-medium text-white/45",
            item === active && "bg-od-accent font-semibold text-white"
          )}
        >
          {item}
        </div>
      ))}
      <div className="mt-auto rounded-lg px-2.5 py-2.5 text-[13px] font-medium text-white/30">
        Configurações
      </div>
    </div>
  );
}

/**
 * Topbar — search field + notification bell + avatar, on the same dark
 * canvas as the content. `showTrigger` renders the sidebar collapse button
 * (only valid inside a SidebarProvider — leave off for the standalone
 * preview-card DashboardShell, which has no provider).
 */
export function Topbar({ showTrigger = false }: { showTrigger?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3.5 md:px-5">
      <div className="flex min-w-0 flex-1 items-center gap-2 md:flex-none">
        {showTrigger ? (
          <SidebarTrigger className="hidden shrink-0 text-white/50 hover:bg-white/[0.06] hover:text-white md:flex" />
        ) : null}
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 md:w-60 md:flex-none">
          <Search className="size-3.5 shrink-0 text-white/40" strokeWidth={2} />
          <span className="truncate text-[13px] text-white/40">Buscar cliente ou venda</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3.5">
        <div className="relative">
          <div className="flex size-[34px] items-center justify-center rounded-[9px] bg-white/[0.04]">
            <Bell className="size-4 text-white/50" strokeWidth={2} />
          </div>
          <div className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full border-2 border-[#171320] bg-od-accent" />
        </div>
        <div className="flex size-8 items-center justify-center rounded-full bg-od-accent text-xs font-bold text-white">
          JS
        </div>
      </div>
    </div>
  );
}

/**
 * Full dashboard shell: always-dark, three layers of depth (near-black
 * sidebar < dark canvas < elevated metric cards) — no light/dark split
 * between sidebar and content. On mobile the sidebar is replaced by a
 * bottom MobileTabBar and content gets extra bottom padding to clear it.
 */
export function DashboardShell() {
  return (
    <Panel className="relative flex overflow-hidden border-white/[0.06] bg-[#171320] p-0">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar />
        <div className="grid grid-cols-1 gap-3.5 p-5 pb-24 sm:grid-cols-3 md:pb-5">
          <IconMetricCard
            icon={MessageCircle}
            label="Conversas"
            value={87}
            trend="+12% desde ontem"
            accent="brand"
          />
          <IconMetricCard
            icon={Check}
            label="Vendas ganhas"
            value={34}
            trend="+8% desde ontem"
            accent="success"
          />
          <IconMetricCard
            icon={Clock}
            label="Lembretes hoje"
            value={5}
            trend="2 atrasados"
            accent="warning"
          />
        </div>
      </div>
      <MobileTabBar />
    </Panel>
  );
}
