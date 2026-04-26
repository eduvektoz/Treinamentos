"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function Slide({
  children,
  id,
  label,
  className = "",
}: {
  children: ReactNode;
  id: string;
  label?: string;
  className?: string;
}) {
  return (
    <section id={id} className={`relative noise flex items-center justify-center px-8 py-16 ${className}`}>
      {label && (
        <div className="pointer-events-none absolute left-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
          <span className="text-brand-blue">▸</span> {label}
        </div>
      )}
      <div className="pointer-events-none absolute right-8 top-8 font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
        vektoz × rondave
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-20%" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-6xl"
      >
        {children}
      </motion.div>
    </section>
  );
}
