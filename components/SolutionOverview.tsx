"use client";

import { motion } from "framer-motion";

const SOLUTIONS = [
  {
    code: "A",
    title: "Consultoria de Marketing & Comercial",
    desc: "Pensar no que fazer e como fazer para atingir os resultados.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M11 2L13.5 8.5L20 9L15 13.5L16.5 20L11 16.5L5.5 20L7 13.5L2 9L8.5 8.5L11 2Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    accent: "blue",
  },
  {
    code: "B",
    title: "Agente de Licitação",
    desc: "Otimização de tempo e foco nas licitações que realmente têm maior chance de retorno.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path
          d="M3 5H19M3 11H19M3 17H13"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="17" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M19.5 19.5L21 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    accent: "violet",
  },
  {
    code: "C",
    title: "Agente do LinkedIn",
    desc: "Postagens estratégicas com foco em atração de leads qualificados e conversão.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <rect x="2" y="2" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M7 9V15M7 7V7.01M11 15V11.5C11 10.4 11.9 9.5 13 9.5C14.1 9.5 15 10.4 15 11.5V15"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    accent: "copper",
  },
];

export function SolutionOverview() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8 py-16">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 07 · solução
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 flex w-full max-w-7xl flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue">
            // a solução
          </div>
          <h2 className="mt-4 font-display text-[clamp(40px,5.5vw,76px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white">
            Três frentes <span className="text-gradient">integradas.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-300">
            Cada uma resolve um ponto do ciclo. Juntas, quebram a estagnação.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {SOLUTIONS.map((s, i) => {
            const accentMap = {
              blue: {
                glow: "rgba(43,95,255,0.4)",
                border: "border-brand-blue/40",
                bg: "bg-brand-blue/10",
                text: "text-brand-blueSoft",
                shadow: "shadow-[0_0_28px_rgba(43,95,255,0.35)]",
              },
              violet: {
                glow: "rgba(124,58,237,0.4)",
                border: "border-brand-violet/40",
                bg: "bg-brand-violet/10",
                text: "text-brand-violetSoft",
                shadow: "shadow-[0_0_28px_rgba(124,58,237,0.35)]",
              },
              copper: {
                glow: "rgba(224,139,99,0.4)",
                border: "border-brand-copper/40",
                bg: "bg-brand-copper/10",
                text: "text-brand-copper",
                shadow: "shadow-[0_0_28px_rgba(224,139,99,0.3)]",
              },
            }[s.accent as "blue" | "violet" | "copper"];

            return (
              <motion.div
                key={s.code}
                initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + i * 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="glass relative overflow-hidden p-7"
              >
                {/* Background glow */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${accentMap.glow} 0%, transparent 65%)`,
                    filter: "blur(30px)",
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${accentMap.border} ${accentMap.bg} ${accentMap.shadow} ${accentMap.text}`}
                    >
                      {s.icon}
                    </div>
                    <div className={`font-mono text-[40px] font-semibold leading-none ${accentMap.text} opacity-30`}>
                      {s.code}
                    </div>
                  </div>

                  <div className="mt-7">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
                      / entregável {s.code}
                    </div>
                    <h3 className="mt-2 font-display text-[22px] font-semibold leading-snug tracking-[-0.01em] text-white">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink-300">
                      {s.desc}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div className="mt-7 flex items-center gap-2">
                    <div className={`h-[2px] w-10 rounded-full bg-gradient-to-r from-transparent to-current ${accentMap.text}`} />
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-500">
                      detalhado a seguir →
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA - "Como quebramos o ciclo vicioso?" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-14 flex items-center gap-4"
        >
          <div className="font-display text-xl font-light text-ink-200 md:text-2xl">
            Como <span className="font-semibold text-white">quebramos o ciclo vicioso?</span>
          </div>
          <motion.div
            animate={{ x: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-blue/40 bg-brand-blue/15 text-brand-blueSoft shadow-[0_0_20px_rgba(43,95,255,0.4)]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 3L11 8L5 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
