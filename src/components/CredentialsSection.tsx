"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Award,
  GraduationCap,
  Trophy,
  Code,
  Star,
  ExternalLink,
  Terminal,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon, CodeChefIcon } from "./BrandIcons";
import {
  competitions,
  certifications,
  education,
  codingProfiles,
} from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";
import {
  VIEWPORT_CONFIG,
  SPRING_SNAPPY,
  staggerContainer,
  fadeUpItem,
  buttonMotion,
} from "@/lib/motion";

const iconMap: Record<string, React.ElementType> = {
  Code,
  ChefHat: CodeChefIcon,
  Terminal,
  Github: GithubIcon,
};

type CompetitionDetail = {
  summary: string;
  tags: string[];
  hasProjectSection?: boolean;
};

const competitionDetails: Record<string, CompetitionDetail> = {
  "IEEE TechSphere 2026": {
    summary:
      "Presented C-TRACK, an ESP32 + RS-485/Modbus industrial energy telemetry system using K-Means clustering to identify machine-level carbon footprints.",
    tags: ["IoT", "ESP32", "RS-485", "Modbus", "K-Means"],
    hasProjectSection: true,
  },
  "Freshathon at SECE": {
    summary:
      "Built Scheme Sathi, a multilingual AI platform designed to simplify welfare scheme discovery and eligibility matching in regional languages.",
    tags: ["Next.js", "React.js", "Node.js", "Multilingual AI"],
    hasProjectSection: true,
  },
  "Drestein '26": {
    summary:
      "Developed VoiceForJustice-AI, enabling daily-wage workers to file complaints via voice or text with contractor/site validation and geo-tagged evidence.",
    tags: ["React.js", "Node.js", "Bhashini STT", "AI for Humanity"],
    hasProjectSection: true,
  },
  "Barath Academix CodeQuest": {
    summary:
      "Qualified for the final round by solving data structure, algorithmic, and optimization challenges under competitive time constraints.",
    tags: ["C++", "Data Structures", "Algorithms"],
  },
};

const certDetails: Record<
  string,
  { track: string; focus: string; topics: string[] }
> = {
  "Advanced Diploma in Python Programming [ADPP]": {
    track: "Python Programming",
    focus:
      "Foundational and intermediate Python programming covering structured problem solving, data types, and modular program design.",
    topics: [
      "Core Python & Control Flow",
      "Functions, Modules & File Handling",
      "Object-Oriented Programming",
    ],
  },
  "Mastering Data Structures & Algorithms using C and C++": {
    track: "DSA · C / C++",
    focus:
      "Comprehensive implementation of fundamental data structures and algorithmic patterns from scratch in C and C++.",
    topics: [
      "Arrays, Linked Lists, Stacks & Queues",
      "Trees, Graphs, Hashing & Recursion",
      "Sorting, Searching & Time Complexity",
    ],
  },
  "SQL - Intermediate": {
    track: "Relational Databases & SQL",
    focus:
      "Applied relational querying, multi-table joins, nested subqueries, and aggregation patterns verified via HackerRank assessment.",
    topics: [
      "Complex Joins & Set Operations",
      "Subqueries & Aggregate Functions",
      "Relational Data Filtering & Grouping",
    ],
  },
  "Web Application Technologies": {
    track: "Web Architecture & Frontend",
    focus:
      "End-to-end fundamentals of modern web applications covering request-response lifecycles, semantic markup, styling, and dynamic views.",
    topics: [
      "HTTP & Web Application Lifecycle",
      "Structured HTML, CSS & Client Logic",
      "Server-Client Data Integration",
    ],
  },
  "Introduction to Deep Learning": {
    track: "Neural Networks & Deep Learning",
    focus:
      "Conceptual grounding in artificial neural networks, layered architectures, training loops, and foundational deep learning workflows.",
    topics: [
      "Perceptrons & Multi-Layer Networks",
      "Activation Functions & Backpropagation",
      "Model Training & Evaluation Basics",
    ],
  },
};

const eduMeta: Record<
  string,
  { level: string; status: string; highlights?: string[] }
> = {
  "B.E. in Artificial Intelligence and Machine Learning": {
    level: "Undergraduate Degree",
    status: "In Progress",
    highlights: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Machine Learning",
      "Computer Vision",
      "NLP",
    ],
  },
  "Higher Secondary Certificate (HSC)": {
    level: "Higher Secondary",
    status: "Completed",
  },
  "Secondary School Leaving Certificate (SSLC)": {
    level: "Secondary School",
    status: "Completed",
  },
};

function getRankBadgeStyle(role: string) {
  if (role.includes("1st Place") || role.includes("Runner-Up")) {
    return "bg-[#C86A4A]/14 text-[#E08A6D] border-[#C86A4A]/35";
  }
  return "bg-[#F1EFE9]/[0.05] text-[#D7D4CC] border-[#F1EFE9]/15";
}

export default function CredentialsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeComp, setActiveComp] = useState<string>(
    competitions[0]?.title || "IEEE TechSphere 2026"
  );
  const [activeCertIdx, setActiveCertIdx] = useState<number>(0);
  const [activeEduIdx, setActiveEduIdx] = useState<number>(0);

  const activeCert = certifications[activeCertIdx] || certifications[0];
  const activeCertMeta = certDetails[activeCert.title];

  return (
    <section
      id="achievements"
      className="section-hairline relative py-24 md:py-28 bg-[#121317]/65"
      aria-labelledby="credentials-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-14">
            <div className="eyebrow mb-4">Credentials</div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-6">
                <h2
                  id="credentials-heading"
                  className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-[#F1EFE9] tracking-tight"
                >
                  Achievements, Certs &amp; Education
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[#92939A] text-base leading-relaxed">
                  Verified competition honors, technical certifications, academic
                  milestones, and competitive programming profiles.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div>
          {/* ── Interactive Competitions ──────────────────────────────────── */}
          <div className="mb-14 sm:mb-18">
            <ScrollReveal>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="font-semibold text-xl text-[#F1EFE9] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#C86A4A]/12 border border-[#F1EFE9]/10 flex items-center justify-center text-[#C86A4A]">
                    <Trophy size={18} aria-hidden="true" />
                  </span>
                  <span>Competitions</span>
                </h3>
              </div>
            </ScrollReveal>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainer}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"
            >
              {competitions.map((item) => {
                const isActive = activeComp === item.title;
                const extra = competitionDetails[item.title];
                return (
                  <motion.div
                    key={item.title}
                    variants={prefersReducedMotion ? undefined : fadeUpItem}
                    className="h-full"
                  >
                    <SpotlightCard
                      className="h-full"
                      spotlightColor="rgba(200, 106, 74, 0.08)"
                    >
                      <article
                        onMouseEnter={() => setActiveComp(item.title)}
                        onClick={() => setActiveComp(item.title)}
                        className={`editorial-card relative p-6 sm:p-7 h-full rounded-xl flex flex-col justify-between gap-5 transition-colors group ${
                          isActive
                            ? "border-[#C86A4A]/45 bg-[#191B21]"
                            : ""
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="competition-active-bar"
                            transition={SPRING_SNAPPY}
                            className="absolute top-0 left-6 right-6 h-[2px] bg-[#C86A4A]"
                            aria-hidden="true"
                          />
                        )}

                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-3 flex-wrap">
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-md border ${getRankBadgeStyle(
                                item.role
                              )}`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-[2px] ${
                                  isActive
                                    ? "bg-[#C86A4A]"
                                    : "bg-current opacity-70"
                                }`}
                                aria-hidden="true"
                              />
                              <span>{item.role}</span>
                            </span>
                            <span className="text-xs font-mono text-[#92939A]">
                              {item.year}
                            </span>
                          </div>

                          <div>
                            <h4 className="font-serif font-bold text-xl sm:text-2xl text-[#F1EFE9] mb-1.5 tracking-tight">
                              {item.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-[#92939A] leading-relaxed">
                              {item.category} ·{" "}
                              <span className="text-[#F1EFE9] font-medium">
                                {item.project}
                              </span>
                            </p>
                          </div>

                          {extra && (
                            <p className="text-sm text-[#D7D4CC] leading-relaxed">
                              {extra.summary}
                            </p>
                          )}
                        </div>

                        {extra && (
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#F1EFE9]/[0.08]">
                            <div className="flex flex-wrap gap-1.5">
                              {extra.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="pill-tag text-[11px] py-0.5 px-2.5"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            {extra.hasProjectSection && (
                              <a
                                href="#projects"
                                onClick={(e) => e.stopPropagation()}
                                className="group/link inline-flex items-center gap-1 text-xs font-semibold text-[#C86A4A] hover:text-[#F1EFE9] transition-colors"
                              >
                                <span>View Project</span>
                                <ArrowUpRight
                                  size={13}
                                  className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>
                        )}
                      </article>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* ── Interactive Certifications Showcase ───────────────────────── */}
          <div className="mb-14 sm:mb-18">
            <ScrollReveal>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="font-semibold text-xl text-[#F1EFE9] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#C86A4A]/12 border border-[#F1EFE9]/10 flex items-center justify-center text-[#C86A4A]">
                    <Award size={18} aria-hidden="true" />
                  </span>
                  <span>Certifications</span>
                </h3>
              </div>
            </ScrollReveal>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainer}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
            >
              {/* Left: Selector List */}
              <div
                className="lg:col-span-6 space-y-3 flex flex-col justify-between"
                role="listbox"
                aria-label="Certifications list"
              >
                {certifications.map((c, i) => {
                  const isActive = activeCertIdx === i;
                  const meta = certDetails[c.title];

                  return (
                    <motion.button
                      key={c.title}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      variants={prefersReducedMotion ? undefined : fadeUpItem}
                      whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                      onClick={() => setActiveCertIdx(i)}
                      onMouseEnter={() => setActiveCertIdx(i)}
                      className={`relative w-full text-left p-4 sm:p-5 rounded-xl border transition-colors cursor-pointer group overflow-hidden ${
                        isActive
                          ? "bg-[#191B21] border-[#C86A4A]/45"
                          : "bg-[#16171C]/90 border-[#F1EFE9]/10 hover:border-[#F1EFE9]/20"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="cert-active-bar"
                          transition={SPRING_SNAPPY}
                          className="absolute left-0 top-3 bottom-3 w-[3px] bg-[#C86A4A]"
                          aria-hidden="true"
                        />
                      )}

                      <div className="flex items-center justify-between gap-4 pl-2">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <span
                            className={`text-xs font-mono mt-0.5 shrink-0 px-2 py-0.5 rounded-md border transition-colors ${
                              isActive
                                ? "bg-[#C86A4A]/15 text-[#E08A6D] border-[#C86A4A]/35"
                                : "bg-[#101114] text-[#92939A] border-[#F1EFE9]/10"
                            }`}
                          >
                            0{i + 1}
                          </span>
                          <div className="min-w-0">
                            <h4
                              className={`font-semibold text-sm sm:text-base leading-snug transition-colors ${
                                isActive
                                  ? "text-[#F1EFE9]"
                                  : "text-[#D7D4CC] group-hover:text-[#F1EFE9]"
                              }`}
                            >
                              {c.title}
                            </h4>
                            <p className="text-xs text-[#92939A] mt-1">
                              {c.issuer}
                              {meta ? ` · ${meta.track}` : ""}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <span className="text-xs font-mono text-[#C86A4A]">
                            {c.year}
                          </span>
                          <ChevronRight
                            size={15}
                            className={`transition-transform duration-200 ${
                              isActive
                                ? "text-[#F1EFE9] translate-x-0.5"
                                : "text-[#92939A] group-hover:text-[#F1EFE9]"
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Right: Credential Inspector */}
              <motion.div
                variants={prefersReducedMotion ? undefined : fadeUpItem}
                className="lg:col-span-6"
              >
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(200, 106, 74, 0.08)"
                >
                  <div className="editorial-card p-6 sm:p-8 h-full rounded-xl flex flex-col justify-between relative overflow-hidden">
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C86A4A] via-[#C86A4A]/45 to-transparent"
                      aria-hidden="true"
                    />

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCert.title}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                        }
                        transition={{ duration: 0.22 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono bg-[#C86A4A]/14 text-[#E08A6D] border border-[#C86A4A]/30">
                            <Layers size={12} aria-hidden="true" />
                            <span>
                              {activeCertMeta?.track || "Technical Credential"}
                            </span>
                          </span>
                          <span className="text-xs font-mono text-[#92939A]">
                            0{activeCertIdx + 1} / 0{certifications.length}
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#92939A]">
                            Issued by{" "}
                            <span className="text-[#F1EFE9] font-semibold">
                              {activeCert.issuer}
                            </span>{" "}
                            · {activeCert.year}
                          </p>
                          <h4 className="font-serif font-bold text-2xl sm:text-3xl text-[#F1EFE9] tracking-tight leading-snug">
                            {activeCert.title}
                          </h4>
                        </div>

                        {activeCertMeta && (
                          <>
                            <p className="text-sm sm:text-base text-[#D7D4CC] leading-relaxed">
                              {activeCertMeta.focus}
                            </p>

                            <div className="space-y-2.5 pt-2">
                              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#92939A]">
                                Core Curriculum Focus
                              </p>
                              <ul className="space-y-2">
                                {activeCertMeta.topics.map((topic) => (
                                  <li
                                    key={topic}
                                    className="flex items-center gap-2.5 text-sm text-[#D7D4CC]"
                                  >
                                    <CheckCircle2
                                      size={15}
                                      className="text-[#C86A4A] shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    {/* Stepper Footer */}
                    <div className="flex items-center justify-between gap-4 pt-6 mt-6 border-t border-[#F1EFE9]/[0.08]">
                      <div className="flex items-center gap-1.5">
                        {certifications.map((c, idx) => (
                          <button
                            key={c.title}
                            type="button"
                            onClick={() => setActiveCertIdx(idx)}
                            aria-label={`Select certification ${idx + 1}: ${c.title}`}
                            className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                              activeCertIdx === idx
                                ? "w-6 bg-[#C86A4A]"
                                : "w-2 bg-[#F1EFE9]/20 hover:bg-[#F1EFE9]/40"
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <motion.button
                          {...(prefersReducedMotion ? {} : buttonMotion)}
                          type="button"
                          onClick={() =>
                            setActiveCertIdx(
                              (prev) =>
                                (prev - 1 + certifications.length) %
                                certifications.length
                            )
                          }
                          className="w-10 h-10 rounded-md bg-[#101114] hover:bg-[#1C1E24] border border-[#F1EFE9]/12 flex items-center justify-center text-[#F1EFE9] transition-colors cursor-pointer"
                          aria-label="Previous certification"
                        >
                          <ChevronLeft size={16} />
                        </motion.button>
                        <motion.button
                          {...(prefersReducedMotion ? {} : buttonMotion)}
                          type="button"
                          onClick={() =>
                            setActiveCertIdx(
                              (prev) => (prev + 1) % certifications.length
                            )
                          }
                          className="w-10 h-10 rounded-md bg-[#F1EFE9] text-[#101114] hover:bg-[#C86A4A] flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Next certification"
                        >
                          <ChevronRight size={16} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </motion.div>
          </div>

          {/* ── Interactive Education Timeline ────────────────────────────── */}
          <div id="education" className="mb-14 sm:mb-18">
            <ScrollReveal>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="font-semibold text-xl text-[#F1EFE9] flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#C86A4A]/12 border border-[#F1EFE9]/10 flex items-center justify-center text-[#C86A4A]">
                    <GraduationCap size={18} aria-hidden="true" />
                  </span>
                  <span>Education</span>
                </h3>
                <span className="text-xs font-mono text-[#92939A]">
                  Academic Milestones
                </span>
              </div>
            </ScrollReveal>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainer}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="space-y-4"
            >
              {education.map((edu, i) => {
                const isSelected = activeEduIdx === i;
                const isFirst = i === 0;
                const isLast = i === education.length - 1;
                const meta = eduMeta[edu.degree];

                return (
                  <motion.div
                    key={edu.degree}
                    variants={prefersReducedMotion ? undefined : fadeUpItem}
                  >
                    <div className="flex items-stretch gap-3 sm:gap-5">
                      {/* Centered Timeline Track */}
                      <div
                        className="w-6 sm:w-8 shrink-0 relative flex justify-center"
                        aria-hidden="true"
                      >
                        {!isFirst && (
                          <div className="absolute top-0 h-8 w-[1.5px] bg-[#C86A4A]/45" />
                        )}
                        {!isLast && (
                          <div className="absolute top-8 -bottom-4 w-[1.5px] bg-gradient-to-b from-[#C86A4A]/45 via-[#F1EFE9]/20 to-[#C86A4A]/35" />
                        )}

                        <div className="relative mt-6 z-10 flex items-center justify-center w-5 h-5">
                          {isSelected && (
                            <motion.span
                              layoutId="edu-node-ring"
                              transition={SPRING_SNAPPY}
                              className="absolute inset-0 rounded-[4px] border border-[#C86A4A] bg-[#C86A4A]/20"
                            />
                          )}
                          <span
                            className={`w-2.5 h-2.5 rounded-[2px] transition-colors duration-300 ${
                              isSelected
                                ? "bg-[#C86A4A]"
                                : "bg-[#92939A] ring-2 ring-[#121317]"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Card */}
                      <div className="flex-1 min-w-0">
                        <SpotlightCard
                          spotlightColor="rgba(200, 106, 74, 0.08)"
                          enableTilt={false}
                        >
                          <article
                            onMouseEnter={() => setActiveEduIdx(i)}
                            onClick={() => setActiveEduIdx(i)}
                            className={`editorial-card relative p-6 sm:p-7 rounded-xl transition-colors cursor-pointer ${
                              isSelected
                                ? "border-[#C86A4A]/45 bg-[#191B21]"
                                : ""
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="edu-active-bar"
                                transition={SPRING_SNAPPY}
                                className="absolute top-0 left-6 right-6 h-[2px] bg-[#C86A4A]"
                                aria-hidden="true"
                              />
                            )}

                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                              <div className="space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  {meta && (
                                    <span
                                      className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${
                                        meta.status === "In Progress"
                                          ? "bg-[#C86A4A]/14 text-[#E08A6D] border-[#C86A4A]/30"
                                          : "bg-[#101114] text-[#D7D4CC] border-[#F1EFE9]/10"
                                      }`}
                                    >
                                      {meta.level} · {meta.status}
                                    </span>
                                  )}
                                  <span className="text-xs font-mono text-[#92939A] md:hidden">
                                    {edu.period}
                                  </span>
                                </div>

                                <h4 className="font-serif font-bold text-lg sm:text-xl text-[#F1EFE9] tracking-tight">
                                  {edu.degree}
                                </h4>
                                <p className="text-sm text-[#92939A]">
                                  {edu.institution}
                                </p>
                              </div>

                              <div className="text-left md:text-right shrink-0 space-y-1.5">
                                <span className="inline-block px-3.5 py-1.5 rounded-md text-xs font-mono font-semibold bg-[#101114] border border-[#F1EFE9]/15 text-[#F1EFE9]">
                                  {edu.detail}
                                </span>
                                <p className="hidden md:block text-xs font-mono text-[#92939A]">
                                  {edu.period}
                                </p>
                              </div>
                            </div>

                            {meta?.highlights && (
                              <div className="flex flex-wrap items-center gap-2 pt-4 mt-4 border-t border-[#F1EFE9]/[0.08]">
                                <span className="text-[11px] font-mono uppercase tracking-wider text-[#92939A] mr-1">
                                  Core Subjects:
                                </span>
                                {meta.highlights.map((subj) => (
                                  <span
                                    key={subj}
                                    className="pill-tag text-[11px] py-0.5 px-2.5"
                                  >
                                    {subj}
                                  </span>
                                ))}
                              </div>
                            )}
                          </article>
                        </SpotlightCard>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* ── Coding Profiles ───────────────────────────────────────────── */}
          <div>
            <ScrollReveal>
              <h3 className="font-semibold text-xl text-[#F1EFE9] mb-6 flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#C86A4A]/12 border border-[#F1EFE9]/10 flex items-center justify-center text-[#C86A4A]">
                  <Code size={18} aria-hidden="true" />
                </span>
                <span>Coding Profiles</span>
              </h3>
            </ScrollReveal>

            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainer}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {codingProfiles.map((p) => {
                const Icon = iconMap[p.icon] || Code;
                return (
                  <motion.div
                    key={p.platform}
                    variants={prefersReducedMotion ? undefined : fadeUpItem}
                    className="h-full"
                  >
                    <SpotlightCard
                      className="h-full"
                      spotlightColor="rgba(200, 106, 74, 0.08)"
                      enableTilt={false}
                    >
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.platform} profile (@${p.username}), opens in new tab`}
                        className="editorial-card block p-6 h-full rounded-xl group"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className="w-10 h-10 rounded-lg bg-[#C86A4A]/12 border border-[#F1EFE9]/10 flex items-center justify-center text-[#C86A4A]"
                            aria-hidden="true"
                          >
                            <Icon size={18} />
                          </div>
                          <ExternalLink
                            size={14}
                            className="text-[#92939A] group-hover:text-[#F1EFE9] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                            aria-hidden="true"
                          />
                        </div>
                        <h4 className="font-semibold text-base text-[#F1EFE9] mb-1">
                          {p.platform}
                        </h4>
                        <p className="text-xs font-mono text-[#92939A] mb-3">
                          @{p.username}
                        </p>
                        {p.rating ? (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-[#101114] border border-[#C86A4A]/30 text-[#E08A6D]">
                            <Star size={11} aria-hidden="true" />
                            <span>Rating: {p.rating}</span>
                          </div>
                        ) : (
                          <span className="text-xs font-mono text-[#92939A] group-hover:text-[#F1EFE9] transition-colors">
                            View Profile →
                          </span>
                        )}
                      </a>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
