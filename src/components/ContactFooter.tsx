"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUp,
  Copy,
  Check,
  Loader2,
} from "lucide-react";
import { contact, hero, navLinks } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import ScrollReveal from "./ScrollReveal";
import SpotlightCard from "./SpotlightCard";
import {
  EASE_EDITORIAL,
  SPRING_SNAPPY,
  VIEWPORT_CONFIG,
  buttonMotion,
  staggerContainer,
  fadeUpItem,
} from "@/lib/motion";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type FieldKey = "name" | "email" | "subject" | "message";

export default function ContactFooter() {
  const prefersReducedMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [focusedField, setFocusedField] = useState<FieldKey | null>(null);

  const validate = (data: FormData): FormErrors => {
    const next: FormErrors = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (name.length < 2)
      next.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.length < 3) next.subject = "Please include a brief subject.";
    if (message.length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading || submitted) return;

    setSubmitError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    const validationErrors = validate(data);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const res = await fetch(contact.formAction, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        setSubmitError(
          "Could not submit the form right now. Please email me directly using the fallback link below."
        );
      }
    } catch {
      setSubmitError(
        "Network error while sending your message. Please email me directly using the fallback link below."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      {/* ══ CONTACT ══════════════════════════════════════════════════════════ */}
      <section
        id="contact"
        className="section-hairline relative py-24 md:py-28 bg-[#101114]/45"
        aria-labelledby="contact-heading"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
          <ScrollReveal>
            <div className="mb-14">
              <div className="eyebrow mb-4">Get In Touch</div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-6">
                  <h2
                    id="contact-heading"
                    className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl text-[#F1EFE9] tracking-tight"
                  >
                    Contact &amp; Collaboration
                  </h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[#92939A] text-base leading-relaxed">
                    Open to AI/ML, full-stack, and edge IoT internships or
                    engineering collaborations. Reach out by email or use the
                    contact form below.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Contact Info Card */}
            <div className="lg:col-span-5 flex">
              <ScrollReveal className="w-full h-full">
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(200, 106, 74, 0.08)"
                  enableTilt={false}
                >
                  <motion.div
                    variants={prefersReducedMotion ? undefined : staggerContainer}
                    initial={prefersReducedMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={VIEWPORT_CONFIG}
                    className="editorial-card p-7 sm:p-8 rounded-xl h-full flex flex-col justify-between gap-6 relative overflow-hidden"
                  >
                    {/* Subtle animated top hairline accent */}
                    {!prefersReducedMotion && (
                      <motion.div
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{
                          duration: 5.5,
                          repeat: Infinity,
                          repeatDelay: 3.5,
                          ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute top-0 left-0 w-1/3 h-[1.5px] bg-gradient-to-r from-transparent via-[#C86A4A]/80 to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    <div className="space-y-6">
                      <motion.h3
                        variants={prefersReducedMotion ? undefined : fadeUpItem}
                        className="font-serif font-bold text-2xl text-[#F1EFE9]"
                      >
                        Contact Information
                      </motion.h3>

                      <div className="space-y-3">
                        {/* Interactive Email Row */}
                        <motion.div
                          variants={prefersReducedMotion ? undefined : fadeUpItem}
                          whileHover={
                            prefersReducedMotion ? undefined : { x: 4 }
                          }
                          transition={SPRING_SNAPPY}
                          className="group/row flex items-center gap-4 p-2.5 -mx-2.5 rounded-lg hover:bg-[#F1EFE9]/[0.03] transition-colors"
                        >
                          <motion.div
                            whileHover={
                              prefersReducedMotion
                                ? undefined
                                : { scale: 1.08, rotate: -6 }
                            }
                            transition={SPRING_SNAPPY}
                            className="w-11 h-11 rounded-lg bg-[#C86A4A]/12 border border-[#F1EFE9]/10 group-hover/row:border-[#C86A4A]/50 flex items-center justify-center text-[#C86A4A] shrink-0 transition-colors"
                            aria-hidden="true"
                          >
                            <Mail size={18} />
                          </motion.div>
                          <div className="min-w-0">
                            <p className="text-xs font-mono text-[#92939A] mb-0.5">
                              Email
                            </p>
                            <a
                              href={`mailto:${contact.email}`}
                              className="inline-block text-sm font-medium text-[#F1EFE9] hover:text-[#C86A4A] transition-colors break-all"
                            >
                              {contact.email}
                            </a>
                          </div>
                        </motion.div>

                        {/* Interactive Location Row */}
                        <motion.div
                          variants={prefersReducedMotion ? undefined : fadeUpItem}
                          whileHover={
                            prefersReducedMotion ? undefined : { x: 4 }
                          }
                          transition={SPRING_SNAPPY}
                          className="group/row flex items-center gap-4 p-2.5 -mx-2.5 rounded-lg hover:bg-[#F1EFE9]/[0.03] transition-colors"
                        >
                          <motion.div
                            whileHover={
                              prefersReducedMotion
                                ? undefined
                                : { scale: 1.08, y: -2 }
                            }
                            transition={SPRING_SNAPPY}
                            className="w-11 h-11 rounded-lg bg-[#C86A4A]/12 border border-[#F1EFE9]/10 group-hover/row:border-[#C86A4A]/50 flex items-center justify-center text-[#C86A4A] shrink-0 transition-colors"
                            aria-hidden="true"
                          >
                            <MapPin size={18} />
                          </motion.div>
                          <div>
                            <p className="text-xs font-mono text-[#92939A] mb-0.5">
                              Location
                            </p>
                            <p className="text-sm font-medium text-[#F1EFE9]">
                              {contact.location}
                            </p>
                          </div>
                        </motion.div>
                      </div>

                      {/* Live Pulsing Availability Badge */}
                      <motion.div
                        variants={prefersReducedMotion ? undefined : fadeUpItem}
                        className="pt-4 border-t border-[#F1EFE9]/[0.08]"
                      >
                        <div className="relative overflow-hidden flex items-center gap-3 px-4 py-3 rounded-lg bg-[#101114] border border-[#F1EFE9]/[0.08] text-xs text-[#D7D4CC]">
                          <span
                            className="relative flex items-center justify-center w-2.5 h-2.5 shrink-0"
                            aria-hidden="true"
                          >
                            {!prefersReducedMotion && (
                              <motion.span
                                animate={{
                                  scale: [1, 2.1, 1],
                                  opacity: [0.6, 0, 0.6],
                                }}
                                transition={{
                                  duration: 2.4,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }}
                                className="absolute inset-0 rounded-full bg-[#C86A4A]"
                              />
                            )}
                            <span className="relative w-2 h-2 rounded-[2px] bg-[#C86A4A]" />
                          </span>
                          <span>{hero.availability}</span>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      variants={prefersReducedMotion ? undefined : fadeUpItem}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <motion.button
                          {...(prefersReducedMotion ? {} : buttonMotion)}
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2.5 rounded-md bg-[#101114] hover:bg-[#1C1E24] border border-[#F1EFE9]/15 hover:border-[#C86A4A]/50 text-[#F1EFE9] text-xs font-medium transition-colors cursor-pointer"
                          aria-live="polite"
                        >
                          <AnimatePresence mode="wait" initial={false}>
                            {copied ? (
                              <motion.span
                                key="copied"
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : { opacity: 0, scale: 0.9 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                exit={
                                  prefersReducedMotion
                                    ? undefined
                                    : { opacity: 0, scale: 0.9 }
                                }
                                transition={SPRING_SNAPPY}
                                className="inline-flex items-center gap-2 text-[#C86A4A]"
                              >
                                <Check size={14} aria-hidden="true" />
                                <span>Email Copied!</span>
                              </motion.span>
                            ) : (
                              <motion.span
                                key="copy"
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : { opacity: 0, scale: 0.9 }
                                }
                                animate={{ opacity: 1, scale: 1 }}
                                exit={
                                  prefersReducedMotion
                                    ? undefined
                                    : { opacity: 0, scale: 0.9 }
                                }
                                transition={SPRING_SNAPPY}
                                className="inline-flex items-center gap-2"
                              >
                                <Copy size={14} aria-hidden="true" />
                                <span>Copy Email</span>
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </motion.button>

                        <motion.a
                          {...(prefersReducedMotion ? {} : buttonMotion)}
                          href={`mailto:${contact.email}`}
                          className="group inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2.5 rounded-md bg-[#F1EFE9] text-[#101114] text-xs font-semibold hover:bg-[#C86A4A] transition-colors"
                        >
                          <Send
                            size={13}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                          <span>Send Email</span>
                        </motion.a>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#F1EFE9]/[0.08]">
                        <motion.a
                          {...(prefersReducedMotion ? {} : buttonMotion)}
                          href={contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-md bg-[#101114] hover:bg-[#1C1E24] border border-[#F1EFE9]/12 hover:border-[#C86A4A]/50 text-xs font-medium text-[#D7D4CC] hover:text-[#F1EFE9] transition-colors"
                        >
                          <LinkedinIcon size={15} />
                          <span>LinkedIn</span>
                        </motion.a>
                        <motion.a
                          {...(prefersReducedMotion ? {} : buttonMotion)}
                          href={contact.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-md bg-[#101114] hover:bg-[#1C1E24] border border-[#F1EFE9]/12 hover:border-[#C86A4A]/50 text-xs font-medium text-[#D7D4CC] hover:text-[#F1EFE9] transition-colors"
                        >
                          <GithubIcon size={15} />
                          <span>GitHub</span>
                        </motion.a>
                      </div>
                    </motion.div>
                  </motion.div>
                </SpotlightCard>
              </ScrollReveal>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-7 flex">
              <ScrollReveal delay={0.08} className="w-full h-full">
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(200, 106, 74, 0.08)"
                  enableTilt={false}
                >
                  <div className="editorial-card p-7 sm:p-8 rounded-xl h-full relative overflow-hidden">
                    <AnimatePresence mode="wait">
                      {submitted ? (
                        <motion.div
                          key="success-state"
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, scale: 0.96, y: 8 }
                          }
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={
                            prefersReducedMotion ? undefined : { opacity: 0 }
                          }
                          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                          className="py-12 text-center space-y-3"
                          role="status"
                          aria-live="polite"
                        >
                          <motion.div
                            initial={
                              prefersReducedMotion ? false : { scale: 0.5 }
                            }
                            animate={{ scale: 1 }}
                            transition={SPRING_SNAPPY}
                            className="inline-block"
                          >
                            <CheckCircle2
                              size={42}
                              className="text-[#C86A4A] mx-auto"
                              aria-hidden="true"
                            />
                          </motion.div>
                          <h3 className="font-serif font-bold text-2xl text-[#F1EFE9]">
                            Message Sent
                          </h3>
                          <p className="text-sm text-[#D7D4CC]">
                            Thank you for reaching out. I will respond to your
                            message shortly.
                          </p>
                          <motion.button
                            {...(prefersReducedMotion ? {} : buttonMotion)}
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="mt-2 inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-md bg-[#101114] hover:bg-[#1C1E24] border border-[#F1EFE9]/15 text-xs font-medium text-[#F1EFE9] cursor-pointer"
                          >
                            Send Another Message
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.form
                          key="contact-form"
                          variants={
                            prefersReducedMotion ? undefined : staggerContainer
                          }
                          initial={prefersReducedMotion ? false : "hidden"}
                          whileInView="visible"
                          viewport={VIEWPORT_CONFIG}
                          action={contact.formAction}
                          method="POST"
                          onSubmit={handleSubmit}
                          noValidate
                          className="space-y-5"
                        >
                          <input type="hidden" name="_captcha" value="false" />
                          <input type="hidden" name="_template" value="table" />
                          <input
                            type="hidden"
                            name="_subject"
                            value="New Portfolio Contact Message"
                          />

                          <AnimatePresence>
                            {submitError && (
                              <motion.div
                                initial={
                                  prefersReducedMotion
                                    ? false
                                    : { opacity: 0, y: -6 }
                                }
                                animate={{ opacity: 1, y: 0 }}
                                exit={
                                  prefersReducedMotion
                                    ? undefined
                                    : { opacity: 0 }
                                }
                                role="alert"
                                className="p-4 rounded-lg bg-[#C86A4A]/12 border border-[#C86A4A]/40 text-sm text-[#F1EFE9] space-y-2"
                              >
                                <div className="flex items-start gap-2.5">
                                  <AlertCircle
                                    size={18}
                                    className="text-[#C86A4A] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <p>{submitError}</p>
                                </div>
                                <a
                                  href={`mailto:${contact.email}`}
                                  className="inline-block text-xs font-semibold text-[#F1EFE9] underline"
                                >
                                  Open email client ({contact.email})
                                </a>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <motion.div
                            variants={
                              prefersReducedMotion ? undefined : fadeUpItem
                            }
                            className="grid sm:grid-cols-2 gap-4"
                          >
                            <div>
                              <label
                                htmlFor="contact-name"
                                className={`flex items-center gap-2 text-xs font-mono mb-2 transition-colors ${
                                  focusedField === "name"
                                    ? "text-[#C86A4A]"
                                    : "text-[#D7D4CC]"
                                }`}
                              >
                                <span>Name</span>
                                {focusedField === "name" && (
                                  <motion.span
                                    layoutId="contact-field-dot"
                                    transition={SPRING_SNAPPY}
                                    className="w-1.5 h-1.5 rounded-[2px] bg-[#C86A4A]"
                                    aria-hidden="true"
                                  />
                                )}
                              </label>
                              <input
                                id="contact-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                onFocus={() => setFocusedField("name")}
                                onBlur={() => setFocusedField(null)}
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={
                                  errors.name ? "contact-name-error" : undefined
                                }
                                placeholder="Your Name"
                                className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#101114] border border-[#F1EFE9]/14 text-[#F1EFE9] placeholder:text-[#92939A]/70 text-sm focus:border-[#C86A4A] transition-colors"
                              />
                              {errors.name && (
                                <p
                                  id="contact-name-error"
                                  role="alert"
                                  className="mt-1.5 text-xs text-[#E08A6D]"
                                >
                                  {errors.name}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="contact-email"
                                className={`flex items-center gap-2 text-xs font-mono mb-2 transition-colors ${
                                  focusedField === "email"
                                    ? "text-[#C86A4A]"
                                    : "text-[#D7D4CC]"
                                }`}
                              >
                                <span>Email</span>
                                {focusedField === "email" && (
                                  <motion.span
                                    layoutId="contact-field-dot"
                                    transition={SPRING_SNAPPY}
                                    className="w-1.5 h-1.5 rounded-[2px] bg-[#C86A4A]"
                                    aria-hidden="true"
                                  />
                                )}
                              </label>
                              <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                onFocus={() => setFocusedField("email")}
                                onBlur={() => setFocusedField(null)}
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={
                                  errors.email
                                    ? "contact-email-error"
                                    : undefined
                                }
                                placeholder="your.email@example.com"
                                className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#101114] border border-[#F1EFE9]/14 text-[#F1EFE9] placeholder:text-[#92939A]/70 text-sm focus:border-[#C86A4A] transition-colors"
                              />
                              {errors.email && (
                                <p
                                  id="contact-email-error"
                                  role="alert"
                                  className="mt-1.5 text-xs text-[#E08A6D]"
                                >
                                  {errors.email}
                                </p>
                              )}
                            </div>
                          </motion.div>

                          <motion.div
                            variants={
                              prefersReducedMotion ? undefined : fadeUpItem
                            }
                          >
                            <label
                              htmlFor="contact-subject"
                              className={`flex items-center gap-2 text-xs font-mono mb-2 transition-colors ${
                                focusedField === "subject"
                                  ? "text-[#C86A4A]"
                                  : "text-[#D7D4CC]"
                              }`}
                            >
                              <span>Subject</span>
                              {focusedField === "subject" && (
                                <motion.span
                                  layoutId="contact-field-dot"
                                  transition={SPRING_SNAPPY}
                                  className="w-1.5 h-1.5 rounded-[2px] bg-[#C86A4A]"
                                  aria-hidden="true"
                                />
                              )}
                            </label>
                            <input
                              id="contact-subject"
                              name="subject"
                              type="text"
                              required
                              onFocus={() => setFocusedField("subject")}
                              onBlur={() => setFocusedField(null)}
                              aria-invalid={Boolean(errors.subject)}
                              aria-describedby={
                                errors.subject
                                  ? "contact-subject-error"
                                  : undefined
                              }
                              placeholder="Internship Opportunity / Project Inquiry"
                              className="w-full min-h-[44px] px-4 py-3 rounded-lg bg-[#101114] border border-[#F1EFE9]/14 text-[#F1EFE9] placeholder:text-[#92939A]/70 text-sm focus:border-[#C86A4A] transition-colors"
                            />
                            {errors.subject && (
                              <p
                                id="contact-subject-error"
                                role="alert"
                                className="mt-1.5 text-xs text-[#E08A6D]"
                              >
                                {errors.subject}
                              </p>
                            )}
                          </motion.div>

                          <motion.div
                            variants={
                              prefersReducedMotion ? undefined : fadeUpItem
                            }
                          >
                            <label
                              htmlFor="contact-message"
                              className={`flex items-center gap-2 text-xs font-mono mb-2 transition-colors ${
                                focusedField === "message"
                                  ? "text-[#C86A4A]"
                                  : "text-[#D7D4CC]"
                              }`}
                            >
                              <span>Message</span>
                              {focusedField === "message" && (
                                <motion.span
                                  layoutId="contact-field-dot"
                                  transition={SPRING_SNAPPY}
                                  className="w-1.5 h-1.5 rounded-[2px] bg-[#C86A4A]"
                                  aria-hidden="true"
                                />
                              )}
                            </label>
                            <textarea
                              id="contact-message"
                              name="message"
                              rows={4}
                              required
                              onFocus={() => setFocusedField("message")}
                              onBlur={() => setFocusedField(null)}
                              aria-invalid={Boolean(errors.message)}
                              aria-describedby={
                                errors.message
                                  ? "contact-message-error"
                                  : undefined
                              }
                              placeholder="Tell me about the role, project, or collaboration..."
                              className="w-full px-4 py-3 rounded-lg bg-[#101114] border border-[#F1EFE9]/14 text-[#F1EFE9] placeholder:text-[#92939A]/70 text-sm focus:border-[#C86A4A] transition-colors resize-none"
                            />
                            {errors.message && (
                              <p
                                id="contact-message-error"
                                role="alert"
                                className="mt-1.5 text-xs text-[#E08A6D]"
                              >
                                {errors.message}
                              </p>
                            )}
                          </motion.div>

                          <motion.div
                            variants={
                              prefersReducedMotion ? undefined : fadeUpItem
                            }
                          >
                            <motion.button
                              {...(prefersReducedMotion || loading
                                ? {}
                                : buttonMotion)}
                              type="submit"
                              disabled={loading}
                              className="group relative overflow-hidden w-full min-h-[46px] py-3.5 px-6 rounded-md bg-[#F1EFE9] text-[#101114] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer hover:bg-[#C86A4A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <span>
                                {loading
                                  ? "Sending Message..."
                                  : "Send Message"}
                              </span>
                              {loading ? (
                                <Loader2
                                  size={14}
                                  className="animate-spin"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Send
                                  size={14}
                                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              )}
                            </motion.button>
                          </motion.div>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ═══════════════════════════════════════════════════════════ */}
      <motion.footer
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
        className="relative bg-[#0D0E11] border-t border-[#F1EFE9]/[0.08] pt-14 pb-10"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#F1EFE9]/[0.08] items-center">
            <div className="md:col-span-4 text-center md:text-left space-y-1.5">
              <a
                href="#hero"
                className="font-serif font-bold text-2xl text-[#F1EFE9] hover:text-[#C86A4A] transition-colors inline-block tracking-tight"
              >
                {hero.name}
              </a>
              <p className="text-xs text-[#92939A]">
                AI &amp; ML Engineering Student · Coimbatore, India
              </p>
            </div>

            <nav
              className="md:col-span-5 flex flex-wrap justify-center gap-x-6 gap-y-2"
              aria-label="Footer navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-mono uppercase tracking-[0.14em] text-[#92939A] hover:text-[#F1EFE9] transition-colors accent-underline py-1.5"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="md:col-span-3 flex items-center justify-center md:justify-end gap-2.5">
              {[
                { href: contact.github, icon: GithubIcon, label: "GitHub" },
                {
                  href: contact.linkedin,
                  icon: LinkedinIcon,
                  label: "LinkedIn",
                },
                {
                  href: `mailto:${contact.email}`,
                  icon: Mail,
                  label: "Email",
                },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  {...(prefersReducedMotion ? {} : buttonMotion)}
                  href={s.href}
                  target={s.label !== "Email" ? "_blank" : undefined}
                  rel={s.label !== "Email" ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-md bg-[#16171C] border border-[#F1EFE9]/12 flex items-center justify-center text-[#D7D4CC] hover:text-[#F1EFE9] hover:border-[#C86A4A]/60 transition-colors"
                >
                  <s.icon size={16} />
                </motion.a>
              ))}

              <motion.button
                {...(prefersReducedMotion ? {} : buttonMotion)}
                type="button"
                onClick={scrollToTop}
                className="w-10 h-10 rounded-md bg-[#F1EFE9] text-[#101114] hover:bg-[#C86A4A] flex items-center justify-center transition-colors cursor-pointer ml-1"
                aria-label="Back to top"
              >
                <ArrowUp size={16} />
              </motion.button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#92939A] gap-3">
            <p>© 2026 Ranjan S. All rights reserved.</p>
            <p>Editorial Engineering Portfolio</p>
          </div>
        </div>
      </motion.footer>
    </>
  );
}
