"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, hero } from "@/data/portfolio";
import {
  EASE_EDITORIAL,
  SPRING_SNAPPY,
  buttonMotion,
  staggerContainer,
  fadeUpItem,
} from "@/lib/motion";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setActiveSection(href);
    }
  };

  return (
    <>
      {/* Top Scroll Progress Rule */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left pointer-events-none bg-gradient-to-r from-[#C86A4A] via-[#E08A6D] to-[#F1EFE9]"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-[#F1EFE9]/[0.08] bg-[#101114]/88 backdrop-blur-xl"
        role="banner"
      >
        <nav
          className="max-w-6xl mx-auto h-16 px-5 sm:px-8 lg:px-10 flex items-center justify-between"
          aria-label="Primary navigation"
        >
          {/* Editorial Wordmark */}
          <motion.a
            whileHover={prefersReducedMotion ? undefined : { opacity: 0.85 }}
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-2.5 py-1 group"
          >
            <span
              className="w-2 h-2 rounded-[2px] bg-[#C86A4A] transition-transform duration-200 group-hover:rotate-45"
              aria-hidden="true"
            />
            <span className="font-serif font-bold text-lg tracking-tight text-[#F1EFE9]">
              {hero.name}
            </span>
          </motion.a>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-2 text-[11px] font-mono uppercase tracking-[0.16em] transition-colors duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? "text-[#F1EFE9]"
                        : "text-[#92939A] hover:text-[#F1EFE9]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={SPRING_SNAPPY}
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C86A4A]"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <motion.a
              {...(prefersReducedMotion ? {} : buttonMotion)}
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-5 py-2 rounded-md bg-[#F1EFE9] text-[#101114] font-semibold text-xs tracking-wide hover:bg-[#C86A4A] hover:text-[#101114] transition-colors duration-200"
            >
              Let&apos;s Talk
            </motion.a>

            <motion.button
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              className="md:hidden w-10 h-10 rounded-md bg-[#16171C] border border-[#F1EFE9]/15 flex items-center justify-center text-[#F1EFE9] cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </motion.button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              className="md:hidden border-t border-[#F1EFE9]/10 bg-[#16171C]/98 backdrop-blur-2xl px-5 py-4"
            >
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-1 max-w-md mx-auto"
              >
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <motion.li key={link.href} variants={fadeUpItem}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-md text-xs font-mono uppercase tracking-[0.14em] transition-colors ${
                          isActive
                            ? "text-[#F1EFE9] bg-[#F1EFE9]/[0.06] border border-[#C86A4A]/40 font-semibold"
                            : "text-[#92939A] hover:text-[#F1EFE9] hover:bg-[#F1EFE9]/[0.04]"
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            className="w-1.5 h-1.5 rounded-[2px] bg-[#C86A4A]"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
                <motion.li variants={fadeUpItem} className="pt-2">
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "#contact")}
                    className="flex items-center justify-center min-h-[44px] rounded-md bg-[#F1EFE9] text-[#101114] font-semibold text-xs tracking-wider uppercase hover:bg-[#C86A4A] transition-colors"
                  >
                    Let&apos;s Talk
                  </a>
                </motion.li>
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
