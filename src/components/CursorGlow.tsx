"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, useSpring, useMotionValue, useReducedMotion } from "framer-motion";

const subscribe = () => () => {};

export default function CursorGlow() {
  const prefersReducedMotion = useReducedMotion();
  const canUseCursor = useSyncExternalStore(
    subscribe,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );

  const mouseX = useMotionValue(-350);
  const mouseY = useMotionValue(-350);

  const smoothX = useSpring(mouseX, { damping: 30, stiffness: 180, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 30, stiffness: 180, mass: 0.5 });

  const active = canUseCursor && !prefersReducedMotion;

  useEffect(() => {
    if (!active) return;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [active, mouseX, mouseY]);

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden hidden md:block"
      aria-hidden="true"
    >
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full opacity-45"
        style={{
          left: smoothX,
          top: smoothY,
          background:
            "radial-gradient(circle, rgba(224, 138, 109, 0.085) 0%, rgba(88, 122, 168, 0.04) 42%, transparent 72%)",
        }}
      />
    </div>
  );
}
