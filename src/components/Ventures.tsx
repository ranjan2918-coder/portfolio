"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ExternalLink,
  X,
  Cpu,
  Target,
  UserCheck,
  Layers,
  Workflow,
  Wrench,
  Compass,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { projects, Project } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";
import {
  VIEWPORT_CONFIG,
  SPRING_SNAPPY,
  staggerContainer,
  fadeUpItem,
  chipContainer,
  chipItem,
  modalBackdrop,
  modalPanel,
  buttonMotion,
} from "@/lib/motion";

const projectImages: Record<string, string> = {
  "c-track":
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  "scheme-sathi":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  voiceforjustice:
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
};

function CaseStudyModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const cs = project.caseStudy;
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKey);
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto">
      <motion.div
        variants={prefersReducedMotion ? undefined : modalBackdrop}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        exit={prefersReducedMotion ? undefined : "exit"}
        onClick={onClose}
        className="fixed inset-0 bg-[#0B0C0E]/85 backdrop-blur-lg"
        aria-hidden="true"
      />
      <motion.div
        variants={prefersReducedMotion ? undefined : modalPanel}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        exit={prefersReducedMotion ? undefined : "exit"}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto overscroll-contain z-10 rounded-xl my-auto bg-[#14151A] border border-[#F1EFE9]/15 shadow-[0_30px_80px_rgba(0,0,0,0.9)]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        aria-describedby="case-study-tagline"
      >
        {/* Banner Header */}
        <div className="relative h-52 sm:h-64 w-full overflow-hidden shrink-0 rounded-t-xl border-b border-[#F1EFE9]/10">
          <div
            className="absolute inset-0 bg-cover bg-center grayscale-[20%]"
            style={{ backgroundImage: `url(${projectImages[project.id]})` }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#14151A] via-[#14151A]/75 to-[#101114]/40"
            aria-hidden="true"
          />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-md text-xs font-mono bg-[#101114]/85 text-[#F1EFE9] border border-[#F1EFE9]/18">
                {project.year} Case Study
              </span>
              <motion.a
                {...(prefersReducedMotion ? {} : buttonMotion)}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-semibold bg-[#101114]/85 hover:bg-[#F1EFE9] text-[#F1EFE9] hover:text-[#101114] border border-[#F1EFE9]/20 transition-colors"
              >
                <GithubIcon size={13} />
                <span>GitHub Code</span>
              </motion.a>
            </div>
            <motion.button
              ref={closeButtonRef}
              type="button"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              onClick={onClose}
              className="w-10 h-10 rounded-md bg-[#101114]/85 hover:bg-[#F1EFE9] text-[#F1EFE9] hover:text-[#101114] border border-[#F1EFE9]/20 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Case Study modal"
            >
              <X size={18} />
            </motion.button>
          </div>
          <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8 z-10">
            <h2
              id="case-study-title"
              className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-[#F1EFE9] tracking-tight mb-1.5"
            >
              {project.title}
            </h2>
            <p
              id="case-study-tagline"
              className="text-[#D7D4CC] text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed"
            >
              {cs.tagline}
            </p>
          </div>
        </div>

        {/* Staggered Modal Body Content */}
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          className="p-5 sm:p-8 md:p-10 space-y-8"
        >
          {/* 1. Overview */}
          <motion.section
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="space-y-2.5"
          >
            <h3 className="font-serif font-bold text-xl text-[#F1EFE9] flex items-center gap-2.5">
              <span
                className="w-2 h-2 rounded-[2px] bg-[#C86A4A]"
                aria-hidden="true"
              />
              Project Overview
            </h3>
            <p className="text-[#D7D4CC] text-sm sm:text-base leading-relaxed">
              {cs.overview}
            </p>
          </motion.section>

          {/* 2. Verified Technical Specifications */}
          <motion.section
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="space-y-3"
          >
            <h3 className="font-semibold text-xs font-mono uppercase tracking-[0.16em] text-[#92939A]">
              Verified Technical Scope
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
              {cs.verifiedScope.map((spec) => (
                <div
                  key={spec.label}
                  className="p-4 rounded-lg bg-[#101114] border border-[#F1EFE9]/10"
                >
                  <p className="text-xs text-[#92939A] font-mono mb-1">
                    {spec.label}
                  </p>
                  <p className="text-sm font-semibold text-[#F1EFE9]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 3. Problem Statement & Engineering Objective */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="grid md:grid-cols-2 gap-5"
          >
            <section className="p-5 sm:p-6 rounded-xl bg-[#101114]/80 border border-[#F1EFE9]/10 space-y-2.5">
              <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#C86A4A] font-mono">
                <span
                  className="w-1.5 h-1.5 rounded-[2px] bg-[#C86A4A]"
                  aria-hidden="true"
                />
                Problem Statement
              </h3>
              <p className="text-sm text-[#D7D4CC] leading-relaxed">
                {cs.challenge}
              </p>
            </section>
            <section className="p-5 sm:p-6 rounded-xl bg-[#101114]/80 border border-[#F1EFE9]/10 space-y-2.5">
              <h3 className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#F1EFE9] font-mono">
                <Target
                  size={14}
                  className="text-[#C86A4A]"
                  aria-hidden="true"
                />
                Engineering Objective
              </h3>
              <p className="text-sm text-[#D7D4CC] leading-relaxed">
                {cs.objective}
              </p>
            </section>
          </motion.div>

          {/* 4. Individual Technical Contribution */}
          <motion.section
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="p-5 sm:p-6 rounded-xl bg-[#101114]/90 border border-[#F1EFE9]/10 space-y-2"
          >
            <h3 className="font-semibold text-base text-[#F1EFE9] flex items-center gap-2">
              <UserCheck
                size={18}
                className="text-[#C86A4A]"
                aria-hidden="true"
              />
              Individual Technical Contribution
            </h3>
            <p className="text-sm text-[#D7D4CC] leading-relaxed">
              {cs.contribution}
            </p>
          </motion.section>

          {/* 5. Technology Selection & Justification */}
          <motion.section
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="space-y-3.5"
          >
            <h3 className="font-serif font-bold text-xl text-[#F1EFE9] flex items-center gap-2.5">
              <Layers
                size={19}
                className="text-[#C86A4A]"
                aria-hidden="true"
              />
              Technology Selection &amp; Justification
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {cs.techJustification.map((item) => (
                <div
                  key={item.tech}
                  className="p-4 rounded-lg bg-[#101114] border border-[#F1EFE9]/10 space-y-1.5"
                >
                  <p className="text-sm font-semibold text-[#F1EFE9]">
                    {item.tech}
                  </p>
                  <p className="text-xs text-[#92939A] leading-relaxed">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 6. System Architecture Flow */}
          <motion.section
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="space-y-4"
          >
            <h3 className="font-serif font-bold text-xl text-[#F1EFE9] flex items-center gap-2.5">
              <Cpu size={19} className="text-[#C86A4A]" aria-hidden="true" />
              System Architecture
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {cs.architecture.map((stage, idx) => (
                <div
                  key={stage.title}
                  className="relative p-4 rounded-lg bg-[#101114] border border-[#F1EFE9]/10 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#F1EFE9]">
                      {stage.title}
                    </span>
                    {idx < cs.architecture.length - 1 && (
                      <ArrowRight
                        size={14}
                        className="text-[#C86A4A] shrink-0 hidden lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-xs text-[#92939A] leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 7. Implementation Workflow */}
          <motion.section
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="space-y-3.5"
          >
            <h3 className="font-serif font-bold text-xl text-[#F1EFE9] flex items-center gap-2.5">
              <Workflow
                size={19}
                className="text-[#C86A4A]"
                aria-hidden="true"
              />
              Implementation Workflow
            </h3>
            <ol className="space-y-2.5">
              {cs.workflow.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-lg bg-[#101114]/75 border border-[#F1EFE9]/[0.08]"
                >
                  <span className="w-6 h-6 rounded-md bg-[#C86A4A]/15 text-[#C86A4A] flex items-center justify-center text-xs font-mono shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-[#D7D4CC] leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </motion.section>

          {/* 8. Technical Challenges & Solutions */}
          <motion.section
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="space-y-3.5"
          >
            <h3 className="font-serif font-bold text-xl text-[#F1EFE9] flex items-center gap-2.5">
              <Wrench
                size={19}
                className="text-[#C86A4A]"
                aria-hidden="true"
              />
              Technical Challenges &amp; Solutions
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {cs.challengesAndSolutions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-lg bg-[#101114] border border-[#F1EFE9]/10 space-y-2.5"
                >
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#92939A]">
                    Challenge
                  </p>
                  <p className="text-sm text-[#F1EFE9] leading-relaxed">
                    {item.challenge}
                  </p>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#C86A4A] pt-1">
                    Engineering Solution
                  </p>
                  <p className="text-sm text-[#92939A] leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 9. Real-World Applications & Future Improvements */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="grid md:grid-cols-2 gap-5"
          >
            <section className="p-5 rounded-lg bg-[#101114] border border-[#F1EFE9]/10 space-y-3">
              <h3 className="font-semibold text-base text-[#F1EFE9] flex items-center gap-2">
                <Compass
                  size={17}
                  className="text-[#C86A4A]"
                  aria-hidden="true"
                />
                Real-World Applications
              </h3>
              <ul className="space-y-2">
                {cs.applications.map((app, i) => (
                  <li
                    key={i}
                    className="text-sm text-[#D7D4CC] leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-[#C86A4A] mt-0.5">·</span>
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="p-5 rounded-lg bg-[#101114] border border-[#F1EFE9]/10 space-y-3">
              <h3 className="font-semibold text-base text-[#F1EFE9] flex items-center gap-2">
                <Sparkles
                  size={17}
                  className="text-[#C86A4A]"
                  aria-hidden="true"
                />
                Current Limitations &amp; Future Improvements
              </h3>
              <ul className="space-y-2">
                {cs.limitationsAndFuture.map((item, i) => (
                  <li
                    key={i}
                    className="text-sm text-[#D7D4CC] leading-relaxed flex items-start gap-2"
                  >
                    <span className="text-[#92939A] mt-0.5">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>

          {/* Tech Chips */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="space-y-2.5 pt-4 border-t border-[#F1EFE9]/10"
          >
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#92939A]">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span key={t} className="pill-tag">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Modal Footer Actions */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUpItem}
            className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#F1EFE9]/12"
          >
            <div className="flex flex-wrap items-center gap-3">
              <motion.a
                {...(prefersReducedMotion ? {} : buttonMotion)}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-md bg-[#F1EFE9] text-[#101114] text-xs uppercase tracking-wider font-semibold hover:bg-[#C86A4A] transition-colors"
              >
                <GithubIcon size={15} />
                <span>View GitHub Repository</span>
              </motion.a>
              {project.liveDemo && project.liveDemo !== "#" && (
                <motion.a
                  {...(prefersReducedMotion ? {} : buttonMotion)}
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-md bg-[#1C1E24] hover:bg-[#252830] border border-[#F1EFE9]/18 text-[#F1EFE9] text-xs uppercase tracking-wider font-semibold transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </motion.a>
              )}
            </div>

            <motion.button
              {...(prefersReducedMotion ? {} : buttonMotion)}
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-5 py-2.5 rounded-md bg-[#101114] hover:bg-[#1C1E24] border border-[#F1EFE9]/15 text-[#92939A] hover:text-[#F1EFE9] text-xs uppercase tracking-wider font-medium cursor-pointer transition-colors"
            >
              Close
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

type ProjectFilter = "all" | "ai-ml" | "iot" | "web";

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All Builds" },
  { id: "ai-ml", label: "AI & NLP" },
  { id: "iot", label: "Edge IoT" },
  { id: "web", label: "Full-Stack" },
];

function matchesProjectFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter === "all") return true;
  if (filter === "iot") {
    return project.stack.some((t) =>
      ["ESP32", "IoT", "RS-485", "Modbus"].includes(t)
    );
  }
  if (filter === "ai-ml") {
    return project.stack.some((t) =>
      ["K-Means Clustering", "Multilingual AI", "Bhashini STT", "Python"].includes(t)
    );
  }
  return project.stack.some((t) =>
    ["Next.js", "React.js", "Node.js"].includes(t)
  );
}

export default function Ventures() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");
  const prefersReducedMotion = useReducedMotion();

  const visibleProjects = projects.filter((p) =>
    matchesProjectFilter(p, activeFilter)
  );

  return (
    <section
      id="projects"
      className="section-hairline relative py-24 md:py-28 bg-[#101114]/45"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <ScrollReveal>
          <div className="mb-10">
            <div className="eyebrow mb-4">Featured Projects</div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-6">
                <h2
                  id="projects-heading"
                  className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-[#F1EFE9] tracking-tight"
                >
                  Engineering Builds &amp; Case Studies
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[#92939A] text-base leading-relaxed">
                  Explore the problem statements, architecture decisions, and
                  implementation workflows behind each project.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Category Switcher Pills (CarbonChain segmented filter pattern) */}
        <div
          role="tablist"
          aria-label="Filter featured projects"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#16171C] border border-[#F1EFE9]/10 mb-10"
        >
          {PROJECT_FILTERS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-4 py-2 rounded-md text-xs font-mono transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#101114] font-semibold"
                    : "text-[#92939A] hover:text-[#F1EFE9]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-md bg-[#F1EFE9]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="space-y-7">
          {visibleProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                className="w-full"
                spotlightColor="rgba(200, 106, 74, 0.08)"
              >
                <article className="editorial-card relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-xl group">
                  {/* Project Preview Image */}
                  <div
                    onClick={() => setSelected(project)}
                    className="lg:col-span-5 relative h-56 sm:h-64 lg:h-auto min-h-[16rem] overflow-hidden bg-[#131419] cursor-pointer"
                  >
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { scale: 1.04, opacity: 0.8 }
                      }
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={VIEWPORT_CONFIG}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-cover bg-center grayscale-[25%] transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{
                        backgroundImage: `url(${projectImages[project.id]})`,
                      }}
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-r from-transparent to-[#16171C]/90 hidden lg:block"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#16171C] to-transparent lg:hidden"
                      aria-hidden="true"
                    />

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#101114]/88 text-[#F1EFE9] border border-[#F1EFE9]/15">
                        {project.year}
                      </span>
                      <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#C86A4A]/20 text-[#E08A6D] border border-[#C86A4A]/35">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="hidden lg:flex items-center gap-1.5 absolute bottom-4 left-4 px-3 py-1.5 rounded-md bg-[#101114]/88 border border-[#F1EFE9]/15 text-[11px] font-mono text-[#F1EFE9] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <BookOpen
                        size={12}
                        className="text-[#C86A4A]"
                        aria-hidden="true"
                      />
                      <span>Inspect Architecture</span>
                    </div>
                  </div>

                  {/* Project Summary & Actions */}
                  <div className="lg:col-span-7 relative p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                    <span
                      className="hidden sm:block absolute top-6 right-8 font-serif font-bold text-5xl text-[#F1EFE9]/[0.04] select-none pointer-events-none"
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#F1EFE9] tracking-tight mb-3">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="text-left hover:text-[#C86A4A] transition-colors cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="text-[#D7D4CC] text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
                        {project.solution}
                      </p>
                      <motion.ul
                        variants={prefersReducedMotion ? undefined : chipContainer}
                        initial={prefersReducedMotion ? false : "hidden"}
                        whileInView="visible"
                        viewport={VIEWPORT_CONFIG}
                        className="flex flex-wrap gap-2 mb-8"
                        aria-label={`${project.title} technologies`}
                      >
                        {project.stack.map((t) => (
                          <motion.li
                            key={t}
                            variants={prefersReducedMotion ? undefined : chipItem}
                          >
                            <span className="pill-tag transition-colors">
                              {t}
                            </span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#F1EFE9]/[0.08]">
                      <div className="flex items-center gap-6">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-[40px] text-sm font-medium text-[#D7D4CC] hover:text-[#F1EFE9] transition-colors accent-underline"
                        >
                          <GithubIcon size={16} />
                          <span>Source Code</span>
                        </a>
                        {project.liveDemo && project.liveDemo !== "#" && (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#D7D4CC] hover:text-[#F1EFE9] transition-colors"
                          >
                            <ExternalLink size={16} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>

                      <motion.button
                        {...(prefersReducedMotion ? {} : buttonMotion)}
                        type="button"
                        onClick={() => setSelected(project)}
                        className="group/btn inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-md bg-[#F1EFE9] text-[#101114] text-xs font-semibold hover:bg-[#C86A4A] transition-colors cursor-pointer"
                        aria-label={`Open case study for ${project.title}`}
                      >
                        <BookOpen size={14} aria-hidden="true" />
                        <span>View Case Study</span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </motion.button>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <CaseStudyModal
            project={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
