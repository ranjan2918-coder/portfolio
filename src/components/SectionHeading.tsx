"use client";

import { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <ScrollReveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-4 mb-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-primary">
          {title}
        </h2>
        <div className="flex-1 h-px bg-border" aria-hidden="true" />
      </div>
      {subtitle && (
        <p className="text-secondary text-lg max-w-2xl">{subtitle}</p>
      )}
    </ScrollReveal>
  );
}
