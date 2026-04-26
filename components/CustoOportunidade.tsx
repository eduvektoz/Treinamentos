"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Prospecção Ativa (e-mails, ligações, mensagens, rede social)",
  "Renegociação de Contratos",
  "Recuperação de oportunidades",
  "Pedidos de indicação",
  "Aceleração do braço de Semi-novos",
];

export function CustoOportunidade() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8 py-16">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 06 · custo de oportunidade
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 gap-12 lg:grid-cols-5">
        {/* Left: definition + headline */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue"
          >
            // custo de oportunidade
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display text-[clamp(36px,5vw,68px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white"
          >
            Não é sobre <span className="text-gradient">trabalhar mais.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-5 font-display text-2xl font-light leading-snug text-ink-200 md:text-[28px]"
          >
            É sobre fazer{" "}
            <span className="font-medium text-white">mais em menos tempo.</span>
          </motion.p>

          {/* Definition card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="glass mt-10 p-6"
          >
            <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-blueSoft">
              <span className="h-px w-6 bg-brand-blue" />
              eficiência
            </div>
            <p className="text-sm leading-relaxed text-ink-200">
              Capacidade de realizar tarefas ou atingir objetivos utilizando o{" "}
              <span className="text-white">mínimo de recursos possível</span>{" "}
              — tempo, dinheiro, energia, materiais — evitando desperdícios.
            </p>
          </motion.div>
        </div>

        {/* Right: list of activities + Vender highlighted */}
        <div className="lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400"
          >
            <span className="h-px w-8 bg-brand-blue" />
            no que esse tempo poderia ser investido
          </motion.div>

          <ul className="space-y-3">
            {ITEMS.map((text, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.7 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ x: 4 }}
                className="glass flex items-center gap-4 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] font-mono text-[11px] tabular-nums text-ink-300">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="font-display text-base font-medium text-white md:text-[17px]">
                  {text}
                </div>
              </motion.li>
            ))}

            {/* Vender — destacado como destino */}
            <motion.li
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.7 + ITEMS.length * 0.1 + 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="glass-hero relative mt-4 overflow-hidden p-6"
            >
              {/* Glow interno */}
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(43,95,255,0.45) 0%, transparent 65%)",
                  filter: "blur(40px)",
                }}
              />
              <div
                className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 65%)",
                  filter: "blur(40px)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-brand-blue/40 bg-brand-blue/15 shadow-[0_0_24px_rgba(43,95,255,0.4)]">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      fill="none"
                      className="text-white"
                    >
                      <path
                        d="M4 11L9 16L18 7"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-brand-blueSoft">
                      destino final
                    </div>
                    <div className="mt-1 font-display text-3xl font-semibold leading-none text-white md:text-[40px]">
                      Vender.
                    </div>
                  </div>
                </div>
                <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-300 md:flex">
                  <span className="h-px w-6 bg-gradient-to-r from-transparent to-brand-blue" />
                  onde tudo converge
                </div>
              </div>
            </motion.li>
          </ul>
        </div>
      </div>
    </section>
  );
}
