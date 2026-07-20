"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { DashboardShell } from "@/components/design-system/dashboard-shell";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden pb-[500px] pt-[1000px]">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Venda sem perder o fio, <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                com scroll animado
              </span>
            </h1>
          </>
        }
      >
        <div className="h-full w-full overflow-auto rounded-2xl bg-od-bg p-4">
          <DashboardShell />
        </div>
      </ContainerScroll>
    </div>
  );
}
