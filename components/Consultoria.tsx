"use client";

import { motion } from "framer-motion";

const STEPS = [
  "Diagnóstico situacional",
  "Compilação de informações internas e de mercado",
  "Identificação de gargalos",
  "Identificação de oportunidades e definição de meta",
  "Estruturação de estratégias de marketing",
  "Planejamento e cronograma de atividades",
  "Execução e acompanhamento de resultados",
];

export function Consultoria() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8 py-16">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 08 · entregável a
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-5">
        {/* Left: header */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-brand-blue"
          >
            // entregável a
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-[clamp(40px,5.2vw,72px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white"
          >
            Consultoria de{" "}
            <span className="text-gradient">marketing.</span>
          </motion.h2>

          {/* 6 encontros badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-brand-blue/40 bg-brand-blue/10 px-4 py-2 shadow-[0_0_20px_rgba(43,95,255,0.25)]"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-blue opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-blue" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-blueSoft">
              6 encontros
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-7 max-w-md text-base leading-relaxed text-ink-300"
          >
            Pensar no <span className="text-white">o quê</span> e{" "}
            <span className="text-white">como fazer</span> para destravar a
            máquina comercial da Rondave.
          </motion.p>

          {/* Objetivo destacado */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="glass-hero relative mt-10 overflow-hidden p-6"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(43,95,255,0.4) 0%, transparent 65%)",
                filter: "blur(35px)",
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-brand-blueSoft">
                <span className="h-px w-6 bg-brand-blue" />
                objetivo
              </div>
              <div className="mt-3 font-display text-2xl font-semibold leading-snug text-white md:text-[26px]">
                Prospecção e{" "}
                <span className="text-gradient">presença de marca.</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: numbered list */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400"
          >
            <span className="h-px w-8 bg-brand-blue" />
            etapas da consultoria
          </motion.div>

          <ol className="space-y-3">
            {STEPS.map((text, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.55 + i * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                className="glass group flex items-center gap-5 p-4"
              >
                <div className="relative shrink-0">
                  <div
                    className="absolute inset-0 -z-10 rounded-lg opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(43,95,255,0.6), rgba(124,58,237,0.6))",
                    }}
                  />
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-brand-blue/40 bg-brand-blue/10 font-mono text-sm font-semibold tabular-nums text-brand-blueSoft">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>
                <div className="flex-1 font-display text-[16.5px] font-medium leading-snug text-white">
                  {text}
                </div>
                {i === STEPS.length - 1 && (
                  <div className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-blueSoft md:block">
                    → resultado
                  </div>
                )}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
