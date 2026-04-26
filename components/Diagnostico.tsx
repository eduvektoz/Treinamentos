"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Cenário Econômico Brasileiro Difícil: Aumento da Taxa de Juros a 15%",
  "Faturamento abaixo do esperado e custos altos",
  "Margem comprimida e caixa apertado",
  "Equipe sobrecarregada e falta de tempo",
  "Falta de estratégia de marketing e comercial bem definidas",
  "Volume de leads e vendas abaixo do desejado",
];

export function Diagnostico() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8 py-16">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 03 · diagnóstico
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue">
            // diagnóstico
          </div>
          <h2 className="mt-4 font-display text-[clamp(40px,5.5vw,80px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white">
            O que <span className="text-gradient">identificamos.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-300">
            Pontos críticos que mapeamos na operação atual da Rondave.
          </p>
        </motion.div>

        {/* Items grid */}
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ITEMS.map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.55,
                delay: 0.45 + i * 0.13,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="glass group flex items-start gap-5 p-6"
            >
              <div className="relative shrink-0">
                <div
                  className="absolute inset-0 -z-10 rounded-md opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(43,95,255,0.6), rgba(124,58,237,0.6))",
                  }}
                />
                <div className="rounded-md border border-brand-blue/40 bg-brand-blue/10 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-brand-blueSoft tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <div className="font-display text-[17px] font-medium leading-snug text-white md:text-[18px]">
                {text}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.6 }}
          className="mt-12 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400"
        >
          <span className="caret text-brand-blue">▊</span>
          mas o que tudo isso gera juntos?
        </motion.div>
      </div>
    </section>
  );
}
