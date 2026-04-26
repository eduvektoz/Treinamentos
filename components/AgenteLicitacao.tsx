"use client";

import { motion } from "framer-motion";

const FLOW_STEPS = [
  {
    label: "Inbox",
    desc: "leitura diária automática",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="3.5" width="14" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 5.5L9 10L16 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Parse",
    desc: "extração de dados",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M5 3L3 5L5 7M13 3L15 5L13 7M9 13H9.01M3 11H15M5 11V15M13 11V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Regras",
    desc: "município + palavras-chave",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M3 6H15M3 9H12M3 12H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="14.5" cy="9" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Classifica",
    desc: "ideal / conferir / descartar",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="3" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="3" width="6" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="6" y="11" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Relatório",
    desc: "pré-aprovadas no e-mail",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="3" y="2" width="12" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 6H12M6 9H12M6 12H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const MOCKUPS = [
  {
    badge: "ideal",
    badgeColor: "mint",
    orgao: "Vale S.A.",
    objeto: "Locação de 25 veículos 4×4 para operação na mina de Carajás",
    valor: "R$ 2,8M",
    prazo: "24 meses",
    municipio: "Parauapebas / PA",
    matches: ["frota 4×4", "região atendida", "ticket alto"],
  },
  {
    badge: "conferir",
    badgeColor: "blue",
    orgao: "Eletrobras Furnas",
    objeto: "12 veículos para manutenção de linhas de transmissão",
    valor: "R$ 1,2M",
    prazo: "12 meses",
    municipio: "Itutinga / MG",
    matches: ["tipo de cliente", "frota mista (4×4 + utilitário)"],
  },
  {
    badge: "descartar",
    badgeColor: "ink",
    orgao: "Pref. Municipal de Maceió",
    objeto: "60 carros populares 1.0 para frota administrativa",
    valor: "R$ 800k",
    prazo: "18 meses",
    municipio: "Maceió / AL",
    matches: [],
  },
];

const COLOR_MAP = {
  mint: {
    border: "border-brand-mint/50",
    bg: "bg-brand-mint/10",
    text: "text-brand-mint",
    glow: "shadow-[0_0_24px_rgba(126,212,184,0.35)]",
  },
  blue: {
    border: "border-brand-blue/50",
    bg: "bg-brand-blue/10",
    text: "text-brand-blueSoft",
    glow: "shadow-[0_0_24px_rgba(43,95,255,0.35)]",
  },
  ink: {
    border: "border-ink-600/60",
    bg: "bg-ink-700/30",
    text: "text-ink-400",
    glow: "shadow-none",
  },
};

export function AgenteLicitacao() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8 py-12">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 09 · entregável b
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 flex w-full max-w-7xl flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between gap-6"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue">
              // entregável b
            </div>
            <h2 className="mt-3 font-display text-[clamp(36px,5vw,64px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white">
              Agente de <span className="text-gradient">Licitação.</span>
            </h2>
          </div>
          <div className="hidden max-w-md text-right md:block">
            <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-brand-blueSoft">
              objetivo
            </div>
            <div className="mt-1.5 text-[14px] leading-snug text-ink-200">
              Focar no que <span className="text-white">realmente pode virar oportunidade</span> e liberar o time para gerar receita.
            </div>
          </div>
        </motion.div>

        {/* Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10"
        >
          <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
            <span className="h-px w-8 bg-brand-blue" />
            como funciona
          </div>
          <div className="glass relative flex items-center justify-between gap-2 p-5 md:gap-4 md:p-6">
            {FLOW_STEPS.map((step, i) => (
              <div key={i} className="flex flex-1 items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.6 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-1 flex-col items-center text-center"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-blue/40 bg-brand-blue/10 text-brand-blueSoft shadow-[0_0_18px_rgba(43,95,255,0.25)]">
                    {step.icon}
                  </div>
                  <div className="mt-2.5 font-display text-[13px] font-semibold text-white">
                    {step.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-400">
                    {step.desc}
                  </div>
                </motion.div>
                {i < FLOW_STEPS.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.7 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: "left" }}
                    className="h-px w-full max-w-[40px] origin-left bg-gradient-to-r from-brand-blue/60 to-brand-blue/20"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mockup relatório — 3 cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-8"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
              <span className="h-px w-8 bg-brand-blue" />
              relatório diário · exemplo
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-500">
              23 abr · 06:00
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {MOCKUPS.map((m, i) => {
              const c = COLOR_MAP[m.badgeColor as keyof typeof COLOR_MAP];
              const isDescartar = m.badge === "descartar";
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 1.4 + i * 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className={`glass p-5 ${isDescartar ? "opacity-60" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`rounded-md border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.22em] ${c.border} ${c.bg} ${c.text} ${c.glow}`}
                    >
                      {m.badge}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-500">
                      #{String(i + 1).padStart(3, "0")}
                    </div>
                  </div>

                  <div className="mt-4 font-display text-[15px] font-semibold leading-snug text-white">
                    {m.orgao}
                  </div>
                  <div className={`mt-1.5 text-[12.5px] leading-snug ${isDescartar ? "text-ink-400 line-through decoration-ink-500/40" : "text-ink-300"}`}>
                    {m.objeto}
                  </div>

                  <div className="mt-4 flex items-baseline gap-2 border-t border-white/8 pt-3">
                    <div className={`font-mono text-lg font-semibold tabular-nums ${isDescartar ? "text-ink-400" : "text-white"}`}>
                      {m.valor}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-500">
                      / {m.prazo}
                    </div>
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
                    {m.municipio}
                  </div>

                  {m.matches.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {m.matches.map((tag, j) => (
                        <span
                          key={j}
                          className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] ${c.border} ${c.bg} ${c.text}`}
                        >
                          ✓ {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  {isDescartar && (
                    <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-500">
                      ✗ fora do perfil
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Nota humana — destaque */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9 }}
          className="mt-6 flex items-start gap-4 rounded-xl border border-brand-copper/40 bg-brand-copper/5 p-4 backdrop-blur-md shadow-[0_0_28px_-8px_rgba(224,139,99,0.4)]"
        >
          <div className="mt-0.5 shrink-0 rounded-md border border-brand-copper/50 bg-brand-copper/15 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-copper">
            checagem humana
          </div>
          <div className="text-[13px] leading-relaxed text-ink-200">
            No início, <span className="text-white">todas as licitações passam por validação humana</span> para identificar possíveis erros e evitar perda de oportunidades. À medida que o agente é calibrado, a triagem ganha autonomia.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
