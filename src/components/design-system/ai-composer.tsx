import * as React from "react";
import { Paperclip, Send, Sparkles } from "lucide-react";

/**
 * Dark glass AI chat composer — the "Sócio-Assistente" entry point.
 * Attach/command icon buttons, send button, animated "thinking" dots.
 */
export function AiComposer() {
  return (
    <div className="relative overflow-hidden rounded-[20px] bg-[#0f0d11] p-10">
      <div
        className="pointer-events-none absolute -top-10 left-[20%] size-[220px] rounded-full"
        style={{ background: "rgba(92,34,232,0.18)", filter: "blur(60px)" }}
      />
      <div className="relative z-10 mx-auto max-w-[520px]">
        <div className="mb-5 text-center">
          <h3 className="mb-1 text-xl font-semibold text-white">Como posso ajudar hoje?</h3>
          <p className="text-[13px] text-od-text-3">
            Pergunte sobre clientes, vendas ou lembretes
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-xl">
          <div className="px-[18px] py-4 text-sm text-white/25">
            Pergunte ao sócio-assistente...
          </div>
          <div className="flex items-center justify-between border-t border-white/[0.06] px-3.5 py-3">
            <div className="flex gap-2">
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:text-white/70"
                aria-label="Anexar arquivo"
              >
                <Paperclip className="size-[15px]" strokeWidth={2} />
              </button>
              <button
                type="button"
                className="flex size-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:text-white/70"
                aria-label="Comandos"
              >
                <Sparkles className="size-[15px]" strokeWidth={2} />
              </button>
            </div>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white/30"
              disabled
            >
              Enviar
              <Send className="size-[13px]" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-4 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-4xl border border-white/[0.06] bg-white/[0.03] px-4 py-2">
            <span className="text-xs font-semibold text-white/60">Sócio-Assistente</span>
            <span className="text-[13px] text-white/40">Pensando</span>
            <span className="flex gap-[3px]">
              {[0, 0.15, 0.3].map((delay) => (
                <span
                  key={delay}
                  className="size-[5px] animate-typing-dot rounded-full bg-white"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
