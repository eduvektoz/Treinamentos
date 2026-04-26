"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Cover() {
  return (
    <section className="relative noise flex h-full min-h-screen w-full items-center justify-center px-8">
      {/* topbar */}
      <div className="absolute left-0 right-0 top-0 flex items-center justify-between px-8 py-6 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-blue opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-blue" />
          </span>
          aguardando início
        </div>
        <div>2026</div>
      </div>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center">
        {/* Logos lado a lado */}
        <div className="flex items-center justify-center gap-10 md:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(12px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Glow halo atrás */}
            <div
              className="pointer-events-none absolute -inset-12 rounded-full opacity-70"
              style={{
                background:
                  "radial-gradient(circle, rgba(43,95,255,0.35) 0%, transparent 65%)",
                filter: "blur(40px)",
              }}
            />
            <div className="relative overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.06)]">
              <Image
                src="/rondave-logo.png"
                alt="Rondave"
                width={600}
                height={200}
                className="h-24 w-auto md:h-32 lg:h-36"
                priority
              />
            </div>
          </motion.div>

          {/* Divider luminoso */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="relative h-32 w-px md:h-40"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-transparent" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 0%, rgba(91,130,255,0.8) 50%, transparent 100%)",
                filter: "blur(4px)",
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(12px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Glow halo atrás */}
            <div
              className="pointer-events-none absolute -inset-12 rounded-full opacity-70"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 65%)",
                filter: "blur(40px)",
              }}
            />
            <div className="relative font-display text-6xl font-semibold leading-none tracking-tight text-white md:text-7xl lg:text-[88px]">
              Vektoz<span className="text-brand-blue">.</span>
            </div>
          </motion.div>
        </div>

        {/* Frase ambiente */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="mt-24 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.32em] text-brand-blue">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-brand-blue" />
            reunião de apresentação
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-brand-blue" />
          </div>
          <div className="caret font-mono text-xl text-ink-400">▊</div>
        </motion.div>
      </div>

      {/* Bottom ambient hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-24 left-0 right-0 flex justify-center"
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.4em] text-ink-500">
          → para iniciar
        </div>
      </motion.div>
    </section>
  );
}
