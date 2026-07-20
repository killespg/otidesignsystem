"use client";

import {
  BadgeDollarSign,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  ChevronRight,
  CircleGauge,
  FileSearch,
  Files,
  Landmark,
  LogOut,
  ReceiptText,
  Scale,
  Settings,
  Users,
  WalletCards,
} from "lucide-react";
import { LogoMark } from "./logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const itemClass =
  "min-h-9 text-white/48 hover:bg-white/[0.055] hover:text-white data-active:bg-white/[0.075] data-active:font-semibold data-active:text-white";

const legalItems = [
  { label: "Casos", icon: BriefcaseBusiness, badge: "48" },
  { label: "Prazos", icon: CalendarDays, badge: "7", tone: "danger" },
  { label: "Consulta processual", icon: FileSearch },
  { label: "Documentos", icon: Files, badge: "4" },
];

const financeItems = [
  { label: "Honorários", icon: BadgeDollarSign },
  { label: "Recebíveis", icon: WalletCards, badge: "12" },
  { label: "Despesas", icon: ReceiptText },
];

export function LawSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-white/[0.06]">
      <SidebarHeader className="gap-3 p-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex min-w-0 items-center gap-2">
            <LogoMark size={24} className="shrink-0" />
            <span className="truncate text-[14px] font-extrabold text-white group-data-[collapsible=icon]:hidden">
              OtimizIA
            </span>
          </div>
          <SidebarTrigger className="size-7 shrink-0 text-white/40 hover:bg-white/[0.06] hover:text-white group-data-[collapsible=icon]:hidden" />
        </div>
        <div className="mx-1 rounded-lg border border-white/[0.07] bg-white/[0.035] px-3 py-2.5 group-data-[collapsible=icon]:hidden">
          <p className="truncate text-[12px] font-semibold text-white/80">Almeida & Ramos</p>
          <p className="mt-0.5 text-[10px] text-white/35">Escritório de advocacia</p>
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-0 px-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger
                    render={
                      <SidebarMenuButton tooltip="Visão geral" isActive className={itemClass}>
                        <CircleGauge />
                        <span>Visão geral</span>
                      </SidebarMenuButton>
                    }
                  />
                  <SidebarMenuAction className="text-white/30 group-data-[state=open]/collapsible:rotate-90">
                    <ChevronRight />
                  </SidebarMenuAction>
                  <CollapsibleContent>
                    <SidebarMenuSub className="border-white/[0.08]">
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#" isActive className="bg-white/[0.055] text-white">
                          <span>Meu dia</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#" className="text-white/40 hover:bg-white/[0.05] hover:text-white">
                          <span>Desempenho</span>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Sócio-Assistente" className={itemClass}>
                  <Bot />
                  <span>Sócio-Assistente</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-white/23">Jurídico</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {legalItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton tooltip={item.label} className={itemClass}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge ? (
                    <SidebarMenuBadge className={item.tone === "danger" ? "text-red-400" : "text-white/35"}>
                      {item.badge}
                    </SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-white/23">Financeiro</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {financeItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton tooltip={item.label} className={itemClass}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge ? <SidebarMenuBadge className="text-white/35">{item.badge}</SidebarMenuBadge> : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-white/23">Escritório</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Clientes e atendimentos" className={itemClass}>
                  <Users />
                  <span>Clientes e atendimentos</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Equipe" className={itemClass}>
                  <Scale />
                  <span>Equipe</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Relatórios" className={itemClass}>
                  <Landmark />
                  <span>Relatórios</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-0 px-2 pb-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Configurações" className={itemClass}>
              <Settings />
              <span>Configurações</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Sair" className={itemClass}>
              <LogOut />
              <span>Sair</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
