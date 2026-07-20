import { Wifi } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/design-system/section";
import { ThemeToggle } from "@/components/design-system/theme-toggle";
import { ColorSwatches } from "@/components/design-system/color-swatches";
import { TypeScale } from "@/components/design-system/type-scale";
import { MetricCard, AiHighlightCard } from "@/components/design-system/metric-card";
import { TaskList, type Task } from "@/components/design-system/task-row";
import { DashboardShell } from "@/components/design-system/dashboard-shell";
import { DataTable, type ClientRow } from "@/components/design-system/data-table";
import { Hero } from "@/components/design-system/hero";
import { FloatingNav } from "@/components/design-system/floating-nav";
import { LogoMarquee } from "@/components/design-system/logo-marquee";
import { ParticleBackground } from "@/components/design-system/particle-background";
import { SpotlightCard } from "@/components/design-system/spotlight-card";
import { Dock } from "@/components/design-system/dock";
import { AiComposer } from "@/components/design-system/ai-composer";
import { FormControls } from "@/components/design-system/form-controls";

const tasks: Task[] = [
  { title: "Ligar para João da Silva", time: "Hoje, 10:00", priority: "alta" },
  { title: "Enviar proposta para Tech Sul", time: "Hoje, 14:30", priority: "media" },
  { title: "Atualizar cadastro", time: "Amanhã, 09:00", priority: "baixa" },
];

const clients: ClientRow[] = [
  { client: "Tech Sul", status: "proposta", value: "R$ 18.400", lastActivity: "há 3 dias" },
  { client: "Marina Costa", status: "ganho", value: "R$ 6.200", lastActivity: "hoje" },
  { client: "João da Silva", status: "contato", value: "—", lastActivity: "há 1 semana" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[1180px] px-8 pb-[120px] pt-14">
      <div className="mb-14 flex items-start justify-between gap-6">
        <div>
          <div className="mb-[18px] inline-block rounded-4xl bg-od-accent px-3 py-1.5 text-od-label text-white">
            Design System
          </div>
          <h1 className="mb-3 text-display text-od-text">Sistema de design — OtimizIA</h1>
          <p className="max-w-[640px] text-[17px] leading-relaxed text-od-text-2">
            Acento roxo #5c22e8 (theme-color oficial do useotimizia.com), tipografia
            neutra e componentes reais do painel: dashboard, funil e contatos —
            recriados como componentes React de produção (Tailwind + shadcn/ui,
            Framer Motion, @react-three/fiber).
          </p>
        </div>
        <ThemeToggle />
      </div>

      <Section title="Cor" description="Modo claro e escuro compartilham o mesmo acento roxo e a mesma escala neutra, invertida.">
        <ColorSwatches />
      </Section>

      <Section title="Tipografia" description="Inter em todos os pesos. Títulos condensados em tracking negativo; corpo relaxado para leitura.">
        <TypeScale />
      </Section>

      <Section title="Botões & badges" description='Cantos 10px, sombra sutil só no primário. Prioridade: alta = acento, média = âmbar, baixa = neutro.'>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <Button variant="brand" size="od">Começar grátis</Button>
          <Button variant="od-outline" size="od">Entrar no painel</Button>
          <Button variant="od-dark" size="od">Ação escura</Button>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Badge variant="priority-high">Alta prioridade</Badge>
          <Badge variant="priority-medium">Média prioridade</Badge>
          <Badge variant="priority-low">Baixa prioridade</Badge>
          <Badge variant="status-online">
            <Wifi className="size-3" strokeWidth={2.5} />
            Online
          </Badge>
        </div>
      </Section>

      <Section title="Campos & controles" description="Label + Switch — para preferências, formulários e telas de configuração.">
        <FormControls />
      </Section>

      <Section title="Cartões & painéis" description="Bordas 1px suaves, cantos 14–16px, sombra só ao hover. Métricas grandes em 800 weight.">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <MetricCard label="Valor aberto" value="R$ 252k" trend="12% este mês" />
          <MetricCard label="Clientes" value="128" delay={50} />
          <AiHighlightCard eyebrow="Sócio-Assistente" delay={100}>
            Comece pelos clientes com proposta aberta.
          </AiHighlightCard>
        </div>
      </Section>

      <Section title="Linhas de tarefa" description="Para filas, contatos e etapas de funil.">
        <TaskList tasks={tasks} />
      </Section>

      <Section title="Navegação do painel" description="Sidebar fixa + barra superior com busca e notificações — padrão de dashboard profissional aplicado com nosso roxo e tipografia.">
        <DashboardShell />
      </Section>

      <Section title="Tabela de dados" description="Para listas de contatos e negócios: linhas zebradas leves, tags coloridas por status.">
        <DataTable rows={clients} />
      </Section>

      <Section title="Padrão de hero" description="Grid retrô sutil + título com gradiente + pílula de CTA.">
        <Hero />
      </Section>

      <Section title="Nav flutuante & marquee de logos" description="Barra pill com blur ao rolar; faixa de logos infinita com fade nas bordas.">
        <div className="mb-3.5">
          <FloatingNav />
        </div>
        <LogoMarquee />
      </Section>

      <Section title="Fundo de partículas (canvas)" description="Campo de fluxo animado em canvas, na nossa cor de acento — reage ao mouse. Uso pontual em heros de destaque.">
        <div className="relative h-[260px] w-full overflow-hidden rounded-xl bg-[#0f0d11]">
          <ParticleBackground />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="rounded-4xl bg-black/40 px-4 py-2 text-sm font-semibold text-[#e8e2ee]">
              passe o mouse aqui
            </span>
          </div>
        </div>
      </Section>

      <Section title="Cartão com spotlight" description='Brilho que segue o mouse sobre fundo escuro + objeto 3D em WebGL (@react-three/fiber) reagindo ao mouse. Reservado para destaques pontuais, ex. "Sócio-Assistente em ação".'>
        <SpotlightCard />
      </Section>

      <Section title="Dock com ampliação" description="Atalhos rápidos estilo dock, com zoom no hover (Framer Motion). Uso para ações rápidas do painel.">
        <Dock />
      </Section>

      <Section title="Composer do Sócio-Assistente" description='Caixa de pergunta com glass escuro, anexo/comandos e indicador de "pensando".'>
        <AiComposer />
      </Section>

      <Section title="Movimento" description="Entradas suaves (fade + subida 8px, 400–500ms ease), hover com leve elevação em botões primários, transições de cor em 150ms. Sem animações decorativas — movimento serve para orientar, não decorar.">
        <div className="flex items-center gap-4">
          <div className="h-16 w-[120px] animate-fade-up rounded-xl border border-od-border bg-od-surface [animation-iteration-count:infinite] [animation-direction:alternate]" />
          <div className="text-[13px] text-od-text-3">
            fadeUp — usado em cartões e itens de lista ao carregar
          </div>
        </div>
      </Section>
    </main>
  );
}
