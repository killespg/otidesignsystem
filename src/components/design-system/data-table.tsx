import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Panel } from "./panel";

export type ClientStatus = "proposta" | "ganho" | "contato";

export type ClientRow = {
  client: string;
  status: ClientStatus;
  value: string;
  lastActivity: string;
};

const statusVariant: Record<ClientStatus, "tag-accent" | "tag-success" | "tag-neutral"> = {
  proposta: "tag-accent",
  ganho: "tag-success",
  contato: "tag-neutral",
};

const statusLabel: Record<ClientStatus, string> = {
  proposta: "Proposta",
  ganho: "Ganho",
  contato: "Contato",
};

const columns = ["Cliente", "Status", "Valor", "Última atividade"];

/** Client/deal table — zebra striping, status chips, per OtimizIA tokens. */
export function DataTable({ rows }: { rows: ClientRow[] }) {
  return (
    <Panel className="overflow-hidden">
      <div className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-od-border bg-od-bg px-5 py-3">
        {columns.map((col) => (
          <div key={col} className="text-[11px] font-bold uppercase tracking-[0.03em] text-od-text-3">
            {col}
          </div>
        ))}
      </div>
      {rows.map((row, i) => (
        <div
          key={row.client}
          className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center px-5 py-3.5 text-[13px]"
          style={{
            background: i % 2 === 1 ? "var(--od-bg)" : "transparent",
            borderBottom: i < rows.length - 1 ? "1px solid var(--od-border)" : undefined,
          }}
        >
          <div className="font-semibold text-od-text">{row.client}</div>
          <div>
            <Badge variant={statusVariant[row.status]}>{statusLabel[row.status]}</Badge>
          </div>
          <div className="font-semibold text-od-text">{row.value}</div>
          <div className="text-od-text-3">{row.lastActivity}</div>
        </div>
      ))}
    </Panel>
  );
}
