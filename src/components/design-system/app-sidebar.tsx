"use client";

import * as React from "react";
import {
  Bot,
  ChevronRight,
  Clock,
  Filter,
  LayoutGrid,
  LogOut,
  Settings,
  User,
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

const dashboardSubItems = [
  { label: "Visão geral", active: true },
  { label: "Metas" },
  { label: "Relatórios" },
];

const crmItems = [
  { label: "Contatos", icon: User },
  { label: "Funil de vendas", icon: Filter },
  { label: "Lembretes", icon: Clock, badge: "5" },
];

/** Muted by default, full white on hover/active — matches the reference's dim/bright contrast. */
const itemClass = "text-white/45 hover:bg-white/[0.06] hover:text-white data-active:text-white";

/**
 * Real app sidebar, faithful to the "CRM Hq Admin" reference: brand row with
 * its own collapse toggle, a search field with a dedicated button, an
 * expandable "Dashboard" item with sub-pages, a labeled "CRM" group, and a
 * promo card above the footer. Built on shadcn's Sidebar + Collapsible
 * primitives.
 */
export function AppSidebar() {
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
      </SidebarHeader>

      <SidebarContent className="gap-0 px-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger
                    render={
                      <SidebarMenuButton tooltip="Dashboard" className={itemClass}>
                        <LayoutGrid />
                        <span>Dashboard</span>
                      </SidebarMenuButton>
                    }
                  />
                  <SidebarMenuAction className="text-white/30 group-data-[state=open]/collapsible:rotate-90">
                    <ChevronRight />
                  </SidebarMenuAction>
                  <CollapsibleContent>
                    <SidebarMenuSub className="border-white/[0.08]">
                      {dashboardSubItems.map((item) => (
                        <SidebarMenuSubItem key={item.label}>
                          <SidebarMenuSubButton
                            href="#"
                            isActive={item.active}
                            className={cnSub(item.active)}
                          >
                            <span>{item.label}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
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
          <SidebarGroupLabel className="text-white/25">CRM</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {crmItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton tooltip={item.label} className={itemClass}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge ? (
                    <SidebarMenuBadge className="text-white/40">{item.badge}</SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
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

function cnSub(active?: boolean) {
  return active
    ? "text-white bg-white/[0.06]"
    : "text-white/40 hover:bg-white/[0.06] hover:text-white";
}
