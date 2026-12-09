"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { hero, contact } from "@/data/portfolio";
import { EASE_EDITORIAL, buttonMotion } from "@/lib/motion";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

const subscribeNoop = () => () => {};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeNoop,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll parallax separation
  const cutoutScrollY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const backdropScrollY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  // Cursor depth parallax on desktop
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22, mass: 0.5 });

  const fgX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const fgY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const bgX = useTransform(smoothX, [-1, 1], [22, -22]);
  const bgY = useTransform(smoothY, [-1, 1], [16, -16]);

  const allowInteractiveParallax = isFinePointer && !prefersReducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!allowInteractiveParallax || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[calc(100vh-1rem)] flex flex-col justify-center pt-24 pb-8 sm:pt-28 sm:pb-10 overflow-hidden"
      aria-label="Introduction"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">
          {/* LEFT COLUMN: Editorial Identity & Engineering Introduction */}
          <div className="lg:col-span-6 xl:col-span-6 space-y-6 text-left relative z-20">
            {/* Identity Eyebrow + Availability */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 eyebrow">
                <motion.span
                  initial={prefersReducedMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                  className="w-6 h-[1.5px] bg-[#C86A4A] inline-block origin-left"
                  aria-hidden="true"
                />
                Engineering Portfolio
              </span>
              <span
                className="text-[#F1EFE9]/20 hidden sm:inline"
                aria-hidden="true"
              >
                /
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#16171C]/85 border border-[#F1EFE9]/12 text-[11px] font-mono text-[#D7D4CC] backdrop-blur-md">
                <span
                  className="w-1.5 h-1.5 rounded-[2px] bg-[#C86A4A]"
                  aria-hidden="true"
                />
                {hero.availability}
              </span>
            </motion.div>

            {/* Two-Line Masked Editorial Headline Reveal */}
            <h1 className="font-serif font-bold text-[2.2rem] sm:text-5xl md:text-[3.35rem] lg:text-[3.4rem] xl:text-[3.85rem] text-[#F1EFE9] tracking-tight leading-[1.08]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.06, ease: EASE_EDITORIAL }}
                  className="block"
                >
                  Building Ideas Into
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.16, ease: EASE_EDITORIAL }}
                  className="block text-[#C86A4A] italic font-semibold"
                >
                  Intelligent Systems.
                </motion.span>
              </span>
            </h1>

            {/* Name & Supporting Identity Disciplines */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.24,
                ease: EASE_EDITORIAL,
              }}
              className="pt-1 border-t border-[#F1EFE9]/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
            >
              <div className="pt-3 sm:pt-4 flex items-baseline gap-3 shrink-0">
                <span className="font-serif font-semibold text-xl sm:text-2xl text-[#F1EFE9]">
                  {hero.name}
                </span>
              </div>
              <span
                className="hidden sm:block w-px h-5 bg-[#F1EFE9]/15 mt-4"
                aria-hidden="true"
              />
              <ul className="sm:pt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono tracking-wide text-[#92939A]">
                {hero.roles.map((role, index) => (
                  <li key={role} className="inline-flex items-center gap-3">
                    <span className="text-[#D7D4CC]">{role}</span>
                    {index < hero.roles.length - 1 && (
                      <span className="text-[#C86A4A]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Engineering Introduction */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3,
                ease: EASE_EDITORIAL,
              }}
              className="text-[#D7D4CC]/85 text-base sm:text-[1.0625rem] max-w-xl leading-relaxed"
            >
              {hero.intro}
            </motion.p>

            {/* Education Information */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.36,
                ease: EASE_EDITORIAL,
              }}
              className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-[#D7D4CC] border-l-2 border-[#C86A4A]/75 pl-3.5 py-1 max-w-xl"
            >
              <GraduationCap
                size={17}
                className="text-[#C86A4A] shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <span className="leading-snug">{hero.educationLine}</span>
            </motion.div>

            {/* Actions: View Projects, View Resume (Google Drive), GitHub, LinkedIn */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.42,
                ease: EASE_EDITORIAL,
              }}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-2"
            >
              <motion.a
                {...(prefersReducedMotion ? {} : buttonMotion)}
                href={hero.ctaPrimary.href}
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-4 sm:px-6 py-3 rounded-md bg-[#F1EFE9] text-[#101114] font-semibold text-xs sm:text-sm hover:bg-[#C86A4A] transition-colors duration-200"
              >
                <span>{hero.ctaPrimary.label}</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1 shrink-0"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                {...(prefersReducedMotion ? {} : buttonMotion)}
                href={hero.ctaSecondary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-4 sm:px-5 py-3 rounded-md bg-[#16171C]/90 hover:bg-[#1C1E24] border border-[#F1EFE9]/18 hover:border-[#C86A4A]/60 text-[#F1EFE9] font-medium text-xs sm:text-sm transition-colors duration-200 backdrop-blur-md"
              >
                <span>{hero.ctaSecondary.label}</span>
                <ArrowUpRight
                  size={15}
                  className="text-[#C86A4A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  aria-hidden="true"
                />
              </motion.a>

              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-3.5 rounded-md bg-[#16171C]/80 border border-[#F1EFE9]/12 hover:border-[#C86A4A]/55 text-[#92939A] hover:text-[#F1EFE9] text-xs font-mono transition-colors backdrop-blur-md"
              >
                <GithubIcon size={16} aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-3.5 rounded-md bg-[#16171C]/80 border border-[#F1EFE9]/12 hover:border-[#C86A4A]/55 text-[#92939A] hover:text-[#F1EFE9] text-xs font-mono transition-colors backdrop-blur-md"
              >
                <LinkedinIcon size={16} aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Borderless Cutout Portrait Floating in Flowing Volumetric Studio Light */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex items-end justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[540px] xl:min-h-[620px]">
            {/* Multi-layer Volumetric Studio Aurora Key & Rim Lighting (Zero Box / Zero Circle) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: backdropScrollY,
                      x: allowInteractiveParallax ? bgX : 0,
                      translateY: allowInteractiveParallax ? bgY : 0,
                    }
              }
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.08, ease: EASE_EDITORIAL }}
              className="absolute inset-0 pointer-events-none flex items-center justify-center"
              aria-hidden="true"
            >
              {/* Warm Amber/Terracotta Key-Light Plume */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [0.95, 1.08, 0.95],
                        rotate: [-6, 4, -6],
                        opacity: [0.72, 0.95, 0.72],
                      }
                }
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-[420px] sm:w-[540px] h-[460px] sm:h-[580px] rounded-full blur-[78px]"
                style={{
                  background:
                    "radial-gradient(ellipse at 56% 42%, rgba(224, 138, 109, 0.42) 0%, rgba(200, 106, 74, 0.22) 38%, transparent 72%)",
                }}
              />

              {/* Cool Slate Studio Rim Fill (Counter-balance on left shoulder) */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [1.04, 0.94, 1.04],
                        x: [-16, 14, -16],
                        opacity: [0.45, 0.75, 0.45],
                      }
                }
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -left-6 top-[18%] w-[320px] sm:w-[390px] h-[340px] sm:h-[420px] rounded-full blur-[76px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(88, 122, 168, 0.34) 0%, rgba(120, 152, 196, 0.12) 45%, transparent 74%)",
                }}
              />

              {/* Flowing Diagonal Silk Aurora Ribbon Sweeping Behind Silhouette */}
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        x: ["-16%", "18%", "-16%"],
                        y: ["-4%", "5%", "-4%"],
                        opacity: [0.35, 0.65, 0.35],
                      }
                }
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-x-10 top-[14%] h-44 -rotate-[18deg] blur-3xl"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(88, 122, 168, 0.28) 28%, rgba(224, 138, 109, 0.36) 58%, rgba(241, 239, 233, 0.14) 76%, transparent 100%)",
                }}
              />
            </motion.div>

            {/* Foreground Seamless Background-Removed Portrait (Large Presence, Zero Box/Circle) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: cutoutScrollY,
                      x: allowInteractiveParallax ? fgX : 0,
                      translateY: allowInteractiveParallax ? fgY : 0,
                    }
              }
              initial={
                prefersReducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 32,
                      scale: 1.03,
                      clipPath: "inset(10% 0% 0% 0%)",
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
                clipPath: "inset(0% 0% 0% 0%)",
              }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE_EDITORIAL }}
              className="relative z-10 w-full max-w-[300px] sm:max-w-[380px] md:max-w-[410px] lg:max-w-[445px] xl:max-w-[495px] 2xl:max-w-[530px] aspect-[529/732] select-none"
            >
              <Image
                src="/ranjan-cutout.png"
                alt="Portrait of Ranjan S., AI & ML Engineering Student and Full-Stack Developer"
                fill
                priority
                sizes="(max-width: 640px) 300px, (max-width: 1024px) 410px, (max-width: 1280px) 445px, 530px"
                className="object-contain object-bottom"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 82%, rgba(0,0,0,0.68) 92%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 82%, rgba(0,0,0,0.68) 92%, transparent 100%)",
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Domain Strip & Scroll Indicator */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.5, ease: EASE_EDITORIAL }}
        className="max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 pt-6 border-t border-[#F1EFE9]/[0.08] relative z-10 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.16em] text-[#92939A]"
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>
            <span className="text-[#C86A4A]">01</span> Applied Machine Learning
          </span>
          <span>
            <span className="text-[#C86A4A]">02</span> Full-Stack Systems
          </span>
          <span>
            <span className="text-[#C86A4A]">03</span> Edge Telemetry &amp; IoT
          </span>
        </div>

        <a
          href="#skills"
          className="inline-flex items-center gap-2 text-[#D7D4CC] hover:text-[#C86A4A] transition-colors"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={13} aria-hidden="true" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
