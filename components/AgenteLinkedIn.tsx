"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const FEATURES = [
  {
    title: "Busca de temas",
    desc: "relevantes para o ICP definido na consultoria",
  },
  {
    title: "3 opções de pauta",
    desc: "para você escolher o ângulo que mais conversa",
  },
  {
    title: "Post completo",
    desc: "copy de persuasão + CTA pronto para publicar",
  },
  {
    title: "Material de isca",
    desc: "quando o post pede entregável (opcional)",
  },
];

export function AgenteLinkedIn() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8 py-12">
      <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <span className="text-brand-blue">▸</span> slide 10 · entregável c
      </div>
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>

      <div className="relative z-10 grid w-full max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left side — header + flow + features */}
        <div className="lg:col-span-6 xl:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue"
          >
            // entregável c
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-display text-[clamp(36px,5vw,64px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white"
          >
            Agente do <span className="text-gradient">LinkedIn.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-ink-300"
          >
            Postagens estratégicas para atrair decisores de mineradoras, energia e setor público — e converter visualizações em conversas no inbox.
          </motion.p>

          {/* Flow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-8"
          >
            <div className="mb-3 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
              <span className="h-px w-6 bg-brand-blue" />
              fluxo
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-300">
              <span className="rounded-md border border-brand-blue/40 bg-brand-blue/10 px-2.5 py-1.5 uppercase tracking-[0.18em] text-brand-blueSoft">
                tema
              </span>
              <span className="text-ink-500">→</span>
              <span className="rounded-md border border-brand-blue/40 bg-brand-blue/10 px-2.5 py-1.5 uppercase tracking-[0.18em] text-brand-blueSoft">
                3 pautas
              </span>
              <span className="text-ink-500">→</span>
              <span className="rounded-md border border-brand-violet/40 bg-brand-violet/10 px-2.5 py-1.5 uppercase tracking-[0.18em] text-brand-violetSoft">
                copy + cta
              </span>
              <span className="text-ink-500">→</span>
              <span className="rounded-md border border-brand-copper/40 bg-brand-copper/10 px-2.5 py-1.5 uppercase tracking-[0.18em] text-brand-copper">
                isca
              </span>
            </div>
          </motion.div>

          {/* Features */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.75 + i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass flex items-start gap-3 p-4"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-brand-blue/40 bg-brand-blue/10 font-mono text-[10px] tabular-nums text-brand-blueSoft">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="font-display text-[14px] font-semibold leading-tight text-white">
                    {f.title}
                  </div>
                  <div className="mt-0.5 text-[12.5px] leading-snug text-ink-400">
                    {f.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Objetivo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mt-7 flex items-center gap-3 rounded-xl border border-brand-blue/30 bg-brand-blue/5 px-4 py-3 backdrop-blur-md"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-brand-blueSoft">
              objetivo
            </span>
            <span className="text-[13.5px] leading-snug text-white">
              Atração e conversão de leads qualificados.
            </span>
          </motion.div>
        </div>

        {/* Right side — Mockup post LinkedIn */}
        <div className="lg:col-span-6 xl:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
              <span className="h-px w-8 bg-brand-blue" />
              exemplo · post gerado
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-blueSoft">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-pulse" />
              live preview
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="glass-hero relative overflow-hidden p-0"
          >
            {/* Glow */}
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(43,95,255,0.4) 0%, transparent 65%)",
                filter: "blur(40px)",
              }}
            />

            {/* LinkedIn-style card */}
            <div className="relative z-10 rounded-[28px] bg-[#1B1F2E] p-5">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white/10">
                    <Image
                      src="/rondave-logo.png"
                      alt="Rondave"
                      width={48}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-[14px] font-semibold text-white">
                      Rondave
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1L8.5 5L13 5.5L9.5 8.5L10.5 13L7 10.5L3.5 13L4.5 8.5L1 5.5L5.5 5L7 1Z" fill="#5B82FF" />
                      </svg>
                    </div>
                    <div className="text-[11.5px] text-ink-400">
                      Locação de frota 4×4 · B2B para operação remota
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-[10.5px] text-ink-500">
                      <span>4h</span>
                      <span>·</span>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                        <circle cx="5" cy="5" r="4" />
                      </svg>
                    </div>
                  </div>
                </div>
                <button className="text-ink-400 hover:text-white">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                    <circle cx="4" cy="9" r="1.5" />
                    <circle cx="9" cy="9" r="1.5" />
                    <circle cx="14" cy="9" r="1.5" />
                  </svg>
                </button>
              </div>

              {/* Body */}
              <div className="mt-4 space-y-2.5 text-[13px] leading-[1.5] text-ink-100">
                <p className="font-medium text-white">
                  Sua mineradora não perde produção pela mina.
                </p>
                <p className="text-ink-200">
                  Perde pela frota que insiste em manter no balanço.
                </p>
                <p className="text-ink-300">
                  Um dado da operação de um cliente nosso me fez entender a gravidade disso.
                </p>
                <p className="text-ink-300">
                  <span className="font-semibold text-white">14 dias</span> de paralisação por veículo, em média, quando o 4×4 quebra a 380km da concessionária mais próxima.
                </p>
                <p className="text-ink-300">
                  Multiplique isso pela sua frota. Pelo seu turno. Pela sua meta.
                </p>
                <p className="font-medium text-white">Como resolvemos isso?</p>
                <p className="text-ink-300">
                  Montamos um guia rápido com os 5 critérios para decidir entre <span className="text-white">comprar ou alugar 4×4</span> em operação remota:
                </p>
                <div className="space-y-1 pl-1 text-ink-200">
                  <div>→ Custo real por km rodado em terreno crítico</div>
                  <div>→ Tempo de reposição em caso de pane</div>
                  <div>→ Impacto contábil de imobilizar capital</div>
                  <div>→ Compliance de segurança veicular</div>
                  <div>→ Quando alugar é mais barato que comprar</div>
                </div>
                <p className="pt-1 font-medium text-white">
                  Comente <span className="rounded bg-brand-blue/30 px-1.5 py-0.5 font-mono text-[12px] text-brand-blueSoft">FROTA</span> e te envio no direct.
                </p>
              </div>

              {/* Engagement */}
              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-1">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-blue text-[8px]">👍</span>
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-violet text-[8px]">💡</span>
                  </div>
                  <span className="text-[10.5px] text-ink-400 tabular-nums">187</span>
                </div>
                <div className="font-mono text-[10.5px] text-ink-400 tabular-nums">
                  43 comentários · 12 reposts
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-4 gap-1 border-t border-white/5 pt-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-400">
                <button className="rounded py-1.5 hover:bg-white/5">curtir</button>
                <button className="rounded py-1.5 hover:bg-white/5">comentar</button>
                <button className="rounded py-1.5 hover:bg-white/5">repostar</button>
                <button className="rounded py-1.5 hover:bg-white/5">enviar</button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
