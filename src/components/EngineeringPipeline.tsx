"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Mic,
  Database,
  Server,
  Sparkles,
  Activity,
  ShieldCheck,
  Globe,
  Layers,
} from "lucide-react";
import { EASE_EDITORIAL, SPRING_SNAPPY, VIEWPORT_CONFIG } from "@/lib/motion";

type StageId = "ingest" | "process" | "deliver";

interface StageSpec {
  id: StageId;
  step: string;
  label: string;
  coreTitle: string;
  coreSubtitle: string;
  bars: number[];
  barLabels: string[];
  activeLeft: number[];
  activeRight: number[];
}

const STAGES: StageSpec[] = [
  {
    id: "ingest",
    step: "01",
    label: "Ingest & Sensors",
    coreTitle: "Structured Signal & Data Acquisition",
    coreSubtitle: "Hardware telemetry, multilingual speech & database streams",
    bars: [0.46, 0.72, 0.9, 0.62, 0.84],
    barLabels: ["MOD", "STT", "SQL", "API", "RAW"],
    activeLeft: [0, 1, 2, 3],
    activeRight: [0, 3],
  },
  {
    id: "process",
    step: "02",
    label: "AI & ML Engine",
    coreTitle: "Automated ML & Pattern Classification",
    coreSubtitle: "K-Means clustering, NLP eligibility matching & YOLOv8",
    bars: [0.58, 0.82, 0.96, 0.76, 0.68],
    barLabels: ["CLU", "NLP", "INF", "VEC", "VAL"],
    activeLeft: [0, 1, 2],
    activeRight: [0, 1, 2, 4],
  },
  {
    id: "deliver",
    step: "03",
    label: "Full-Stack Delivery",
    coreTitle: "Production Systems & Edge Deployment",
    coreSubtitle: "Next.js dashboards, verified workflows & edge nodes",
    bars: [0.65, 0.78, 0.88, 0.94, 0.72],
    barLabels: ["WEB", "UI", "GEO", "IOT", "OUT"],
    activeLeft: [2, 3],
    activeRight: [0, 1, 2, 3, 4],
  },
];

const LEFT_NODES = [
  { icon: Cpu, title: "ESP32 · RS-485", sub: "Industrial Modbus" },
  { icon: Mic, title: "Bhashini STT", sub: "Multilingual Voice" },
  { icon: Database, title: "PostgreSQL · SQL", sub: "MongoDB & SQLite" },
  { icon: Server, title: "FastAPI · Node", sub: "REST Services" },
];

const RIGHT_NODES = [
  { icon: Activity, label: "C-TRACK Telemetry" },
  { icon: Globe, label: "Scheme Sathi AI" },
  { icon: ShieldCheck, label: "VoiceForJustice-AI" },
  { icon: Layers, label: "Next.js Interfaces" },
  { icon: Sparkles, label: "Edge Inference" },
];

const LEFT_PATHS = [
  "M 0 38 C 72 38, 76 142, 148 142",
  "M 0 110 C 66 110, 82 146, 148 146",
  "M 0 182 C 66 182, 82 150, 148 150",
  "M 0 254 C 72 254, 76 154, 148 154",
];

const RIGHT_PATHS = [
  "M 0 140 C 74 140, 74 28, 148 28",
  "M 0 144 C 72 144, 76 86, 148 86",
  "M 0 148 C 70 148, 78 148, 148 148",
  "M 0 152 C 72 152, 76 210, 148 210",
  "M 0 156 C 74 156, 74 268, 148 268",
];

export default function EngineeringPipeline() {
  const [activeStageId, setActiveStageId] = useState<StageId>("process");
  const prefersReducedMotion = useReducedMotion();

  const activeStage =
    STAGES.find((s) => s.id === activeStageId) ?? STAGES[1];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      className="mt-12 editorial-card rounded-2xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
      aria-label="Engineering workflow architecture"
    >
      {/* Subtle top ambient radial sheen */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(ellipse, rgba(200, 106, 74, 0.25) 0%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      {/* Section Intro + Segmented Stage Switcher (CarbonChain 3-step UX) */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#F1EFE9]/[0.08]">
        <div>
          <span className="eyebrow block mb-2">Architecture In Motion</span>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#F1EFE9] tracking-tight">
            From Raw Signals to Intelligent Systems
          </h3>
        </div>

        {/* Interactive Step Pills */}
        <div
          role="tablist"
          aria-label="Workflow stages"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#101114] border border-[#F1EFE9]/10 self-start md:self-auto"
        >
          {STAGES.map((stage) => {
            const isSelected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveStageId(stage.id)}
                className={`relative px-3.5 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  isSelected
                    ? "text-[#101114] font-semibold"
                    : "text-[#92939A] hover:text-[#F1EFE9]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="pipeline-stage-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-md bg-[#F1EFE9]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span
                    className={
                      isSelected ? "text-[#C86A4A]" : "text-[#C86A4A]/80"
                    }
                  >
                    {stage.step}
                  </span>
                  <span>{stage.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Schematic Diagram Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
        {/* LEFT COLUMN: Input Sources */}
        <div className="lg:col-span-3 space-y-3">
          {LEFT_NODES.map((node, idx) => {
            const Icon = node.icon;
            const isHighlighted = activeStage.activeLeft.includes(idx);
            return (
              <div
                key={node.title}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                  isHighlighted
                    ? "bg-[#101114] border-[#C86A4A]/40 text-[#F1EFE9]"
                    : "bg-[#101114]/60 border-[#F1EFE9]/[0.07] text-[#92939A]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                    isHighlighted
                      ? "bg-[#C86A4A]/15 border-[#C86A4A]/35 text-[#C86A4A]"
                      : "bg-[#16171C] border-[#F1EFE9]/10 text-[#92939A]"
                  }`}
                  aria-hidden="true"
                >
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">{node.title}</p>
                  <p className="text-[11px] font-mono text-[#92939A] truncate">
                    {node.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* LEFT SVG CURVED CONNECTORS (Desktop lg+) */}
        <div className="hidden lg:block lg:col-span-1 h-[296px] relative" aria-hidden="true">
          <svg
            viewBox="0 0 148 296"
            className="w-full h-full overflow-visible"
            fill="none"
            preserveAspectRatio="none"
          >
            {LEFT_PATHS.map((d, i) => {
              const isHighlighted = activeStage.activeLeft.includes(i);
              return (
                <g key={d}>
                  <path
                    d={d}
                    stroke={
                      isHighlighted
                        ? "rgba(200, 106, 74, 0.55)"
                        : "rgba(241, 239, 233, 0.12)"
                    }
                    strokeWidth={isHighlighted ? "1.6" : "1"}
                  />
                  {isHighlighted && !prefersReducedMotion && (
                    <motion.path
                      d={d}
                      stroke="#E08A6D"
                      strokeWidth="2"
                      strokeDasharray="10 68"
                      initial={{ strokeDashoffset: 78 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{
                        duration: 2.2,
                        delay: i * 0.28,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* CENTER INTELLIGENCE CORE */}
        <div className="lg:col-span-4">
          <div className="relative rounded-xl bg-[#101114] border border-[#C86A4A]/45 p-5 sm:p-6 overflow-hidden">
            {/* Subtle glowing top line */}
            <div
              className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C86A4A] to-transparent"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#C86A4A]">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#C86A4A]" />
                    <span>Stage {activeStage.step}</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#92939A]">
                    ACTIVE PIPELINE
                  </span>
                </div>

                <div>
                  <h4 className="font-serif font-bold text-lg text-[#F1EFE9] leading-snug">
                    {activeStage.coreTitle}
                  </h4>
                  <p className="text-xs text-[#92939A] mt-1 leading-relaxed">
                    {activeStage.coreSubtitle}
                  </p>
                </div>

                {/* Stylized Signal Bars Box (Echoing CarbonChain central chart) */}
                <div className="pt-3 border-t border-[#F1EFE9]/[0.08]">
                  <div className="grid grid-cols-5 gap-2 items-end h-20 pt-2">
                    {activeStage.bars.map((val, idx) => (
                      <div
                        key={activeStage.barLabels[idx]}
                        className="flex flex-col items-center gap-1.5 h-full justify-end"
                      >
                        <motion.div
                          initial={
                            prefersReducedMotion ? false : { scaleY: 0.25 }
                          }
                          animate={{ scaleY: 1 }}
                          transition={{
                            duration: 0.45,
                            delay: idx * 0.05,
                            ease: EASE_EDITORIAL,
                          }}
                          style={{ height: `${Math.round(val * 100)}%` }}
                          className={`w-full origin-bottom rounded-t-sm ${
                            idx === 2
                              ? "bg-[#C86A4A]"
                              : idx >= 1 && idx <= 3
                              ? "bg-[#C86A4A]/60"
                              : "bg-[#C86A4A]/35"
                          }`}
                        />
                        <span className="text-[9px] font-mono text-[#92939A]">
                          {activeStage.barLabels[idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT SVG CURVED CONNECTORS (Desktop lg+) */}
        <div className="hidden lg:block lg:col-span-1 h-[296px] relative" aria-hidden="true">
          <svg
            viewBox="0 0 148 296"
            className="w-full h-full overflow-visible"
            fill="none"
            preserveAspectRatio="none"
          >
            {RIGHT_PATHS.map((d, i) => {
              const isHighlighted = activeStage.activeRight.includes(i);
              return (
                <g key={d}>
                  <path
                    d={d}
                    stroke={
                      isHighlighted
                        ? "rgba(200, 106, 74, 0.55)"
                        : "rgba(241, 239, 233, 0.12)"
                    }
                    strokeWidth={isHighlighted ? "1.6" : "1"}
                  />
                  {isHighlighted && !prefersReducedMotion && (
                    <motion.path
                      d={d}
                      stroke="#E08A6D"
                      strokeWidth="2"
                      strokeDasharray="10 68"
                      initial={{ strokeDashoffset: 78 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{
                        duration: 2.2,
                        delay: i * 0.24,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* RIGHT COLUMN: Delivered Outputs */}
        <div className="lg:col-span-3 space-y-2.5">
          {RIGHT_NODES.map((node, idx) => {
            const Icon = node.icon;
            const isHighlighted = activeStage.activeRight.includes(idx);
            return (
              <div
                key={node.label}
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border transition-colors ${
                  isHighlighted
                    ? "bg-[#101114] border-[#C86A4A]/40 text-[#F1EFE9]"
                    : "bg-[#101114]/60 border-[#F1EFE9]/[0.07] text-[#92939A]"
                }`}
              >
                <span className="text-xs font-medium truncate">
                  {node.label}
                </span>
                <Icon
                  size={14}
                  className={
                    isHighlighted ? "text-[#C86A4A] shrink-0" : "shrink-0"
                  }
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
