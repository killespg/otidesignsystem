import type { LucideIcon } from "lucide-react";
import {
  Bell,
  ChevronDown,
  CircleDollarSign,
  FileSearch,
  Maximize2,
  MessageSquare,
  Plus,
  Search,
  WalletCards,
} from "lucide-react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { LawSidebar } from "@/components/design-system/law-sidebar";
import { LawMobileTabBar } from "@/components/design-system/law-mobile-tab-bar";
import { LegalDeadlineHeroCard } from "@/components/design-system/legal-deadline-hero-card";
import { LegalCaseChart } from "@/components/design-system/legal-case-chart";
import { LegalDeadlinesCard } from "@/components/design-system/legal-deadlines-card";
import { LegalCasesTable } from "@/components/design-system/legal-cases-table";
import { SecondaryStatsStrip } from "@/components/design-system/secondary-stats-strip";

function TopbarIconButton({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="hidden size-9 items-center justify-center rounded-lg bg-white/[0.04] text-white/50 transition-colors hover:bg-white/[0.08] hover:text-white sm:flex"
    >
      <Icon size={16} strokeWidth={2} />
    </button>
  );
}

function FilterPill({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-3 text-[12px] font-medium text-white/55 hover:bg-white/[0.06] hover:text-white"
    >
      {label}
      <ChevronDown size={12} />
    </button>
  );
}

function FinanceMetric({ icon: Icon, label, value, note, danger = false }: { icon: LucideIcon; label: string; value: string; note: string; danger?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3 py-3 sm:px-5 sm:first:pl-0">
      <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${danger ? "bg-red-400/10 text-[#fb7767]" : "bg-violet-400/10 text-violet-300"}`}>
        <Icon size={16} />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-white/40">{label}</p>
        <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
          <span className={`text-[17px] font-bold ${danger ? "text-[#fb7767]" : "text-white"}`}>{value}</span>
          <span className="text-[10px] text-white/35">{note}</span>
        </div>
      </div>
    </div>
  );
}

export default function AdvocaciaDashboardPage() {
  return (
    <div className="dark min-h-screen bg-[#171320]">
      <SidebarProvider className="min-h-screen bg-[#171320]">
        <LawSidebar />
        <SidebarInset className="isolate min-w-0 overflow-hidden bg-[#171320]">
          <header className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3.5 md:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 md:max-w-80">
              <Search className="size-3.5 shrink-0 text-white/40" strokeWidth={2} />
              <span className="truncate text-[13px] text-white/40">Buscar cliente, processo ou caso</span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <TopbarIconButton icon={MessageSquare} label="Mensagens" />
              <TopbarIconButton icon={Maximize2} label="Tela cheia" />
              <div className="relative">
                <TopbarIconButton icon={Bell} label="Notificações" />
                <span className="absolute right-1.5 top-1.5 hidden size-1.5 rounded-full bg-[#fb7767] sm:block" />
              </div>
              <div className="flex size-9 items-center justify-center rounded-full bg-white/[0.08] text-xs font-bold text-white/70">MR</div>
            </div>
          </header>

          <main className="w-full p-5 pb-24 md:p-8 md:pb-8">
            <section className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-2xl font-extrabold text-white">Bom dia, Marina</h1>
                <p className="mt-1 text-sm text-white/40">Aqui está o resumo do escritório nesta sexta-feira.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <FilterPill label="Próximos 7 dias" />
                <FilterPill label="Minha carteira" />
                <FilterPill label="Todas as áreas" />
                <button type="button" className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-od-accent px-3 text-[12px] font-semibold text-white hover:bg-od-accent-hover">
                  <Plus size={13} strokeWidth={2.5} />
                  Novo caso
                </button>
              </div>
            </section>

            <section className="grid grid-cols-1 gap-3.5 lg:grid-cols-3">
              <div className="lg:col-span-2"><LegalDeadlineHeroCard /></div>
              <SecondaryStatsStrip
                className="lg:col-span-1"
                items={[
                  { label: "Casos ativos", value: 48, note: "+3 este mês" },
                  { label: "Movimentações hoje", value: 6, note: "1 revisar", noteTone: "warning" },
                ]}
              />
            </section>

            <section className="mt-3.5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
              <div className="lg:col-span-2"><LegalCaseChart /></div>
              <LegalDeadlinesCard />
            </section>

            <section className="mt-4 rounded-lg border border-violet-400/10 bg-violet-400/[0.055] px-4 py-3 sm:flex sm:items-center sm:justify-between sm:gap-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-violet-400/10 text-violet-300"><FileSearch size={15} /></span>
                <div>
                  <p className="text-[13px] font-semibold text-white">Uma movimentação processual requer análise</p>
                  <p className="mt-0.5 text-[11px] text-white/45">O DataJud identificou uma nova intimação no caso Mariana Lopes × Grupo Atlas.</p>
                </div>
              </div>
              <button type="button" className="mt-3 shrink-0 text-[12px] font-semibold text-violet-300 hover:text-violet-200 sm:mt-0">Revisar movimentação</button>
            </section>

            <section className="mt-5">
              <LegalCasesTable />
            </section>

            <section className="mt-5 grid divide-y divide-white/[0.06] border-y border-white/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <FinanceMetric icon={WalletCards} label="Honorários a receber" value="R$ 84,5 mil" note="12 parcelas" />
              <FinanceMetric icon={CircleDollarSign} label="Recebido em julho" value="R$ 38,2 mil" note="+9,4%" />
              <FinanceMetric icon={CircleDollarSign} label="Valores vencidos" value="R$ 12,8 mil" note="4 cobranças" danger />
            </section>
          </main>
          <LawMobileTabBar />
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
