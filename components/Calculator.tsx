"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState, useMemo } from "react";

// Base: 22 dias úteis × 8h = 176h. Usamos internamente, não exibimos.
const WORK_HOURS_PER_MONTH = 176;
const BUSINESS_DAYS = 22;

function AnimatedNumber({
  value,
  format,
  duration = 0.9,
}: {
  value: number;
  format: (v: number) => string;
  duration?: number;
}) {
  const mv = useMotionValue(value);
  const rounded = useTransform(mv, (v) => format(v));
  const [display, setDisplay] = useState(format(value));

  useEffect(() => {
    const controls = animate(mv, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [value, duration, mv, rounded]);

  return <span>{display}</span>;
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <label className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
          {label}
        </label>
        <div className="flex items-baseline gap-1.5 font-mono text-white">
          <span className="text-lg font-medium tabular-nums">
            {format ? format(value) : value}
          </span>
          {unit && <span className="text-xs text-ink-400">{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        className="slider-tech"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ["--pct" as string]: `${pct}%` }}
      />
      <div className="mt-2 flex justify-between font-mono text-[10px] text-ink-500">
        <span>{format ? format(min) : min}</span>
        <span>{format ? format(max) : max}</span>
      </div>
    </div>
  );
}

export function Calculator() {
  const [salary, setSalary] = useState(6000);
  const [people, setPeople] = useState(1);
  const [minsPerDay, setMinsPerDay] = useState(30);

  const calc = useMemo(() => {
    const hourCost = salary / WORK_HOURS_PER_MONTH;
    const hoursPerMonth = (minsPerDay * BUSINESS_DAYS) / 60;
    const costPerMonth = hourCost * hoursPerMonth * people;
    const costPerYear = costPerMonth * 12;

    const aiHoursPerMonth = (5 * BUSINESS_DAYS) / 60;
    const aiCostPerMonth = hourCost * aiHoursPerMonth * people;

    const savedHoursMonth = (hoursPerMonth - aiHoursPerMonth) * people;
    const savedPerMonth = costPerMonth - aiCostPerMonth;
    const savedPerYear = savedPerMonth * 12;

    return {
      hourCost,
      hoursPerMonth: hoursPerMonth * people,
      savedHoursMonth,
      costPerMonth,
      costPerYear,
      savedPerMonth,
      savedPerYear,
    };
  }, [salary, people, minsPerDay]);

  const fmtBRL = (v: number) => {
    const rounded = Math.round(v);
    return `R$ ${rounded.toLocaleString("pt-BR")}`;
  };

  const fmtHour = (v: number) => v.toFixed(1);

  return (
    <div className="w-full">
      <div className="mb-8 max-w-3xl">
        <div className="font-mono text-xs uppercase tracking-[0.3em] text-brand-blue">
          / calculadora de custo oculto
        </div>
        <h2 className="mt-3 font-display text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1.0] tracking-[-0.03em] text-white">
          Quanto custa o seu{" "}
          <span className="text-gradient">tempo de verdade?</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-300">
          Ajuste os parâmetros. O cálculo compara o custo atual de ler licitações
          manualmente com o mesmo processo executado por IA em 5 minutos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        {/* Inputs — glass saltando */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.3 }}
          className="glass p-6 lg:col-span-2"
        >
          <div className="mb-5 flex items-center justify-between border-b border-white/8 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-400">
              parâmetros
            </span>
            <span className="flex items-center gap-2 font-mono text-[10px] text-ink-400">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue animate-pulse" />
              tempo real
            </span>
          </div>
          <div className="space-y-6">
            <Slider
              label="Salário mensal"
              value={salary}
              min={3000}
              max={25000}
              step={500}
              unit=""
              onChange={setSalary}
              format={fmtBRL}
            />
            <Slider
              label="Pessoas que leem"
              value={people}
              min={1}
              max={10}
              step={1}
              unit={people === 1 ? "pessoa" : "pessoas"}
              onChange={setPeople}
            />
            <Slider
              label="Minutos por dia"
              value={minsPerDay}
              min={10}
              max={120}
              step={5}
              unit="min/dia"
              onChange={setMinsPerDay}
            />
          </div>

          <div className="mt-6 rounded-xl border border-white/6 bg-white/[0.03] p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
              custo da hora desse profissional
            </div>
            <div className="mt-1.5 font-mono text-xl font-medium text-white tabular-nums">
              <AnimatedNumber value={calc.hourCost} format={fmtBRL} />
              <span className="ml-2 text-sm text-ink-400">/hora</span>
            </div>
          </div>
        </motion.div>

        {/* Outputs — glass-hero forte saltando */}
        <div className="lg:col-span-3">
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="glass-hero relative overflow-hidden p-7"
          >
            {/* glow interno */}
            <div
              className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(43,95,255,0.35) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
            <div
              className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-blue">
                  // resultado
                </span>
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-400">
                  <span className="h-1 w-1 rounded-full bg-brand-blue animate-pulse" />
                  calculando
                </span>
              </div>

              <div className="mt-6">
                <div className="font-mono text-xs uppercase tracking-[0.22em] text-ink-300">
                  economia anual com automação
                </div>
                <div className="mt-2 font-display text-[clamp(52px,8vw,108px)] font-semibold leading-[0.9] tracking-[-0.04em] text-white">
                  <AnimatedNumber value={calc.savedPerYear} format={fmtBRL} />
                </div>
                <div className="mt-3 flex items-center gap-3 font-mono text-sm text-ink-300">
                  <span className="h-px w-10 bg-gradient-to-r from-brand-blue to-brand-violet" />
                  pagos só em tempo recuperado
                  <span className="caret text-brand-blue">▊</span>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3">
                <Metric
                  label="horas/mês recuperadas"
                  value={<AnimatedNumber value={calc.savedHoursMonth} format={fmtHour} />}
                  unit="h"
                />
                <Metric
                  label="economia mensal"
                  value={<AnimatedNumber value={calc.savedPerMonth} format={fmtBRL} />}
                />
                <Metric
                  label="custo atual/ano"
                  value={<AnimatedNumber value={calc.costPerYear} format={fmtBRL} />}
                  muted
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  unit,
  muted,
}: {
  label: string;
  value: React.ReactNode;
  unit?: string;
  muted?: boolean;
}) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3.5 backdrop-blur-md">
      <div className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-ink-400">
        {label}
      </div>
      <div
        className={`mt-1.5 font-mono text-xl font-medium tabular-nums ${
          muted ? "text-ink-300" : "text-white"
        }`}
      >
        {value}
        {unit && <span className="ml-1 text-sm text-ink-400">{unit}</span>}
      </div>
    </div>
  );
}
