"use client";

import React, { useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SPRING_GENTLE } from "@/lib/motion";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  enableTilt?: boolean;
  enableLift?: boolean;
}

const subscribeNoop = () => () => {};

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(241, 239, 233, 0.06)",
  enableTilt = true,
  enableLift = true,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeNoop,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const interactiveDesktop = isFinePointer && !prefersReducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveDesktop || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCoords({ x, y });

    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      setRotateX(((y - centerY) / centerY) * -3.5);
      setRotateY(((x - centerX) / centerX) * 3.5);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (enableTilt) {
      setRotateX(0);
      setRotateY(0);
    }
  };

  const animateState = !interactiveDesktop
    ? undefined
    : {
        y: enableLift && isHovered ? -4 : 0,
        rotateX: enableTilt ? rotateX : 0,
        rotateY: enableTilt ? rotateY : 0,
        transformPerspective: 1000,
      };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (interactiveDesktop) setIsHovered(true);
      }}
      onMouseLeave={handleMouseLeave}
      animate={animateState}
      transition={SPRING_GENTLE}
      className={`relative overflow-hidden rounded-xl ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Smooth Top Accent Sweep on Hover */}
      {interactiveDesktop && (
        <motion.div
          initial={false}
          animate={{ scaleX: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] origin-left z-30 bg-gradient-to-r from-[#C86A4A] via-[#C86A4A]/60 to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Dynamic Specular Spotlight */}
      {interactiveDesktop && (
        <div
          className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-20"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 75%)`,
          }}
          aria-hidden="true"
        />
      )}

      {/* Subtle border highlight line under cursor */}
      {interactiveDesktop && (
        <div
          className="pointer-events-none absolute -inset-[1px] rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: isHovered ? 0.75 : 0,
            background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, rgba(200, 106, 74, 0.4), transparent 70%)`,
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            padding: "1px",
          }}
          aria-hidden="true"
        />
      )}

      {children}
    </motion.div>
  );
}
