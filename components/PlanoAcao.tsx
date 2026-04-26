"use client";

import { motion } from "framer-motion";

export function PlanoAcao() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 02
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue"
        >
          // o que vamos apresentar
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 font-display text-[clamp(56px,9.5vw,148px)] font-semibold leading-[0.92] tracking-[-0.035em] text-white"
        >
          Plano de Ação<br />
          <span className="text-gradient">Rondave.</span>
        </motion.h1>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 96 }}
          transition={{ duration: 0.7, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 h-[2px] bg-gradient-to-r from-brand-blue via-brand-blueSoft to-brand-violet"
        />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.15 }}
          className="mt-8 max-w-3xl font-display text-2xl font-light leading-[1.35] text-ink-200 md:text-[34px]"
        >
          Eficiência operacional, estruturação de marketing e vendas.
        </motion.p>

        {/* Pontos visuais sutis abaixo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4 }}
          className="mt-16 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400"
        >
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            diagnóstico
          </span>
          <span className="text-ink-500">→</span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            estratégia
          </span>
          <span className="text-ink-500">→</span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
            execução
          </span>
          <span className="text-ink-500">→</span>
          <span className="rounded-full border border-brand-blue/40 bg-brand-blue/10 px-3 py-1.5 text-brand-blue">
            resultado
          </span>
        </motion.div>
      </div>
    </section>
  );
}
