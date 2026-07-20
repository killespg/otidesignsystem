import { Bell, ChevronDown, Maximize2, MessageSquare, Search } from "lucide-react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/design-system/app-sidebar";
import { RevenueHeroCard } from "@/components/design-system/revenue-hero-card";
import { SecondaryStatsStrip } from "@/components/design-system/secondary-stats-strip";
import { RevenueAreaChart } from "@/components/design-system/revenue-area-chart";
import { UpcomingReminders } from "@/components/design-system/upcoming-reminders";
import { TopDealsTable } from "@/components/design-system/top-deals-table";
import { MobileTabBar } from "@/components/design-system/mobile-tab-bar";
import { ThemeToggle } from "@/components/design-system/theme-toggle";

function TopbarIconButton({ icon: Icon, label }: { icon: React.ComponentType<{ size?: number; strokeWidth?: number }>; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-9 items-center justify-center rounded-lg bg-white/[0.04] text-white/50 hover:bg-white/[0.08] hover:text-white"
    >
      <Icon size={16} strokeWidth={2} />
    </button>
  );
}

function FilterPill({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[12px] font-medium text-white/55 hover:bg-white/[0.06] hover:text-white"
    >
      {label}
      <ChevronDown size={12} />
    </button>
  );
}

export default function DashboardDemoPage() {
  return (
    <div className="dark">
      <SidebarProvider className="min-h-screen bg-[#171320]">
        <AppSidebar />
        <SidebarInset className="isolate overflow-hidden bg-[#171320]">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3.5 md:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 md:max-w-72">
              <Search className="size-3.5 shrink-0 text-white/40" strokeWidth={2} />
              <span className="truncate text-[13px] text-white/40">Buscar cliente ou venda</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />
              <TopbarIconButton icon={MessageSquare} label="Mensagens" />
              <TopbarIconButton icon={Maximize2} label="Tela cheia" />
              <div className="relative">
                <TopbarIconButton icon={Bell} label="Notificações" />
                <div className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-od-accent" />
              </div>
              <div className="flex size-9 items-center justify-center rounded-full bg-white/[0.08] text-xs font-bold text-white/70">
                JS
              </div>
            </div>
          </div>

          <div className="w-full p-5 pb-24 md:p-8 md:pb-8">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-extrabold text-white">Olá, Alex</h1>
                <p className="text-sm text-white/40">Aqui está o resumo do seu dia.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <FilterPill label="Este mês" />
                <FilterPill label="Minha equipe" />
                <FilterPill label="Funil: Vendas" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
              <RevenueHeroCard
                className="lg:col-span-2"
                label="Faturamento do mês"
                value="R$ 170 mil"
                goal="R$ 250 mil"
                percent={68}
                trend="+12% vs. mês passado"
              />
              <SecondaryStatsStrip
                className="lg:col-span-1"
                items={[
                  { label: "Conversas", value: 87, note: "+12% desde ontem" },
                  { label: "Lembretes hoje", value: 5, note: "2 atrasados", noteTone: "warning" },
                ]}
              />
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RevenueAreaChart />
              </div>
              <div>
                <UpcomingReminders />
              </div>
            </div>

            <div className="mt-3.5">
              <TopDealsTable />
            </div>
          </div>
          <MobileTabBar anchor="fixed" />
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
