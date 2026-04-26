"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Aprovação da proposta",
    desc: "Confirmação dos entregáveis e do escopo deste plano de ação.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M4 11L9 16L18 7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Criação do contrato",
    desc: "Formalização das condições, prazos e responsabilidades.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M5 3H13L17 7V19H5V3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M13 3V7H17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 12H14M8 15H12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Diagnóstico da consultoria",
    desc: "Primeiro encontro agendado e início do plano em execução.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="3" y="4" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 8H19M8 2V6M14 2V6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="11" cy="13" r="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
];

export function ProximosPassos() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8 py-16">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 12 · próximos passos
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue"
        >
          // próximos passos
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-display text-[clamp(36px,4.8vw,64px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white"
        >
          De agora <span className="text-gradient">até o início.</span>
        </motion.h2>

        {/* Timeline cards */}
        <div className="mt-12 grid w-full grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: 0.45 + i * 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="glass relative overflow-hidden p-6 text-left"
            >
              {/* Glow background */}
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(43,95,255,0.35) 0%, transparent 65%)",
                  filter: "blur(28px)",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-blue/40 bg-brand-blue/10 text-brand-blueSoft shadow-[0_0_20px_rgba(43,95,255,0.3)]">
                    {step.icon}
                  </div>
                  <div className="font-mono text-[36px] font-semibold leading-none text-brand-blue/25 tabular-nums">
                    {step.num}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-blueSoft">
                    / passo {step.num}
                  </div>
                  <h3 className="mt-2 font-display text-[19px] font-semibold leading-snug text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-300">
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Connector arrow (entre cards no desktop) */}
              {i < STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.18 }}
                  className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 md:block"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-blue/40 bg-ink-900/80 text-brand-blueSoft backdrop-blur-md">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M3 2L7 5L3 8"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA - frase de impacto */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16"
        >
          <div
            className="pointer-events-none absolute -inset-12 rounded-full opacity-60"
            style={{
              background:
                "radial-gradient(ellipse, rgba(43,95,255,0.35) 0%, rgba(124,58,237,0.2) 40%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <h3 className="relative z-10 font-display text-[clamp(28px,3.6vw,48px)] font-semibold leading-[1.1] tracking-[-0.025em] text-white">
            Vamos construir o{" "}
            <span className="text-gradient">futuro da Rondave</span> juntos?
          </h3>
        </motion.div>

        {/* Footer — contato Vektoz */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.5 }}
          className="mt-14 flex flex-col items-center gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:gap-8"
        >
          <div className="flex items-center gap-2">
            <div className="font-display text-2xl font-semibold tracking-tight text-white">
              Vektoz<span className="text-brand-blue">.</span>
            </div>
          </div>

          <div className="hidden h-12 w-px bg-white/15 md:block" />

          {/* Eduardo */}
          <div className="flex flex-col items-center gap-1 md:items-start">
            <div className="font-display text-[15px] font-medium text-white">
              Eduardo Salles
              <span className="ml-2 font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-brand-blueSoft">
                CMO
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-ink-300 md:justify-start">
              <a
                href="mailto:eduardo@vektoz.com.br"
                className="transition-colors hover:text-white"
              >
                eduardo@vektoz.com.br
              </a>
              <span className="text-ink-600">·</span>
              <span>(31) 99303-2184</span>
            </div>
          </div>

          <div className="hidden h-12 w-px bg-white/15 md:block" />

          {/* Lucas */}
          <div className="flex flex-col items-center gap-1 md:items-start">
            <div className="font-display text-[15px] font-medium text-white">
              Lucas Veiga
              <span className="ml-2 font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-brand-violetSoft">
                CEO
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-ink-300 md:justify-start">
              <a
                href="mailto:lucas@vektoz.com.br"
                className="transition-colors hover:text-white"
              >
                lucas@vektoz.com.br
              </a>
              <span className="text-ink-600">·</span>
              <span>(31) 99671-2184</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
