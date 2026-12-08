"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";
import EngineeringPipeline from "./EngineeringPipeline";
import {
  Brain,
  Cpu,
  Globe,
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";
import {
  VIEWPORT_CONFIG,
  chipContainer,
  chipItem,
  staggerContainer,
  fadeUpItem,
} from "@/lib/motion";

const capabilityCards = [
  {
    index: "01",
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "End-to-end ML pipelines, NLP workflows, and computer vision models engineered for reliable deployment.",
  },
  {
    index: "02",
    icon: Cpu,
    title: "Edge AI & IoT Systems",
    description:
      "Low-cost embedded telemetry over ESP32, RS-485, and Raspberry Pi with real-time local inference.",
  },
  {
    index: "03",
    icon: Globe,
    title: "Full-Stack Engineering",
    description:
      "Responsive Next.js, React, and FastAPI web applications built for clarity, speed, and accessibility.",
  },
];

const categoryIcons: Record<string, React.ElementType> = {
  languages: Code2,
  "ai-ml": Brain,
  web: Server,
  databases: Database,
  tools: Wrench,
  edge: Cpu,
};

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="section-hairline relative py-24 md:py-28 bg-[#121317]/65"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <ScrollReveal>
          <div className="mb-14">
            <div className="eyebrow mb-4">Technical Arsenal</div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-6">
                <h2
                  id="skills-heading"
                  className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-[#F1EFE9] tracking-tight"
                >
                  Engineering Skills &amp; Stack
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[#92939A] text-base leading-relaxed">
                  Core programming languages, frameworks, databases, and embedded
                  hardware used across my academic and engineering projects.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Core Engineering Capabilities */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12"
        >
          {capabilityCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                variants={prefersReducedMotion ? undefined : fadeUpItem}
                className="h-full"
              >
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(200, 106, 74, 0.08)"
                >
                  <div className="editorial-card relative p-7 h-full flex flex-col justify-between gap-5 rounded-xl group">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-10 h-10 rounded-lg bg-[#C86A4A]/12 border border-[#C86A4A]/25 flex items-center justify-center text-[#C86A4A] transition-colors group-hover:border-[#C86A4A]/50"
                        aria-hidden="true"
                      >
                        <Icon size={20} strokeWidth={1.75} />
                      </div>
                      <span className="text-xs font-mono text-[#92939A]">
                        {card.index}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif font-semibold text-xl text-[#F1EFE9] mb-2 tracking-tight">
                        {card.title}
                      </h3>
                      <p className="text-[#92939A] text-sm leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Engineering Skills Matrix Grid */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {skillCategories.map((cat) => {
            const Icon = categoryIcons[cat.id] || Code2;
            return (
              <motion.div
                key={cat.id}
                variants={prefersReducedMotion ? undefined : fadeUpItem}
                className="h-full"
              >
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(200, 106, 74, 0.07)"
                  enableTilt={false}
                >
                  <div className="editorial-card p-6 sm:p-7 h-full flex flex-col rounded-xl group">
                    <div className="flex items-center gap-3 mb-5 pb-4 border-b border-[#F1EFE9]/[0.08]">
                      <div
                        className="w-9 h-9 rounded-lg bg-[#C86A4A]/10 border border-[#F1EFE9]/10 flex items-center justify-center text-[#C86A4A] shrink-0"
                        aria-hidden="true"
                      >
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-[#92939A]">
                          Category {cat.code}
                        </span>
                        <h3 className="font-semibold text-base text-[#F1EFE9] leading-snug">
                          {cat.title}
                        </h3>
                      </div>
                    </div>

                    <motion.ul
                      variants={prefersReducedMotion ? undefined : chipContainer}
                      initial={prefersReducedMotion ? false : "hidden"}
                      whileInView="visible"
                      viewport={VIEWPORT_CONFIG}
                      className="flex flex-wrap gap-2"
                    >
                      {cat.skills.map((skill) => (
                        <motion.li
                          key={skill}
                          variants={prefersReducedMotion ? undefined : chipItem}
                        >
                          <span className="pill-tag transition-colors">
                            {skill}
                          </span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Interactive 3-Step Engineering Architecture Flow */}
        <EngineeringPipeline />
      </div>
    </section>
  );
}
