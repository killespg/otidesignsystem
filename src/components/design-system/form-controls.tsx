"use client";

import * as React from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Panel } from "./panel";

type ToggleRow = {
  id: string;
  label: string;
  description: string;
  defaultChecked?: boolean;
};

const toggles: ToggleRow[] = [
  {
    id: "auto-renew",
    label: "Renovar assinatura automaticamente",
    description: "Cobra o cartão cadastrado ao fim de cada ciclo.",
    defaultChecked: true,
  },
  {
    id: "product-updates",
    label: "E-mails de novidades",
    description: "Avisos sobre recursos novos do painel.",
    defaultChecked: false,
  },
];

/** Label + Switch — campos de formulário para preferências e configurações. */
export function FormControls() {
  return (
    <Panel className="p-6">
      <div className="mb-5 space-y-1.5">
        <Label htmlFor={toggles[0].id} className="text-od-text">
          Nome da conta
        </Label>
        <input
          id="account-name"
          defaultValue="Alex Parker"
          className="w-full rounded-[10px] border border-od-border bg-od-bg px-3 py-2 text-sm text-od-text outline-none focus-visible:border-od-accent"
        />
      </div>

      <div className="space-y-4">
        {toggles.map((toggle) => (
          <div key={toggle.id} className="flex items-center justify-between gap-4 border-t border-od-border/70 pt-4 first:border-t-0 first:pt-0">
            <div>
              <Label htmlFor={toggle.id} className="text-od-text">
                {toggle.label}
              </Label>
              <p className="mt-0.5 text-xs text-od-text-3">{toggle.description}</p>
            </div>
            <Switch id={toggle.id} defaultChecked={toggle.defaultChecked} />
          </div>
        ))}
      </div>
    </Panel>
  );
}
