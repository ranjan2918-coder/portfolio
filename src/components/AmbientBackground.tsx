"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface AuroraRibbon {
  baseYRatio: number;
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  thickness: number;
  colorStops: [string, string, string];
}

const RIBBONS: AuroraRibbon[] = [
  {
    baseYRatio: 0.28,
    amplitude: 95,
    frequency: 0.0018,
    speed: 0.009,
    phase: 0.4,
    thickness: 260,
    colorStops: [
      "rgba(200, 106, 74, 0)",
      "rgba(200, 106, 74, 0.42)",
      "rgba(224, 138, 109, 0)",
    ],
  },
  {
    baseYRatio: 0.52,
    amplitude: 115,
    frequency: 0.0015,
    speed: -0.0075,
    phase: 2.1,
    thickness: 300,
    colorStops: [
      "rgba(76, 107, 148, 0)",
      "rgba(88, 122, 168, 0.34)",
      "rgba(120, 152, 196, 0)",
    ],
  },
  {
    baseYRatio: 0.72,
    amplitude: 85,
    frequency: 0.0021,
    speed: 0.0105,
    phase: 4.0,
    thickness: 240,
    colorStops: [
      "rgba(200, 106, 74, 0)",
      "rgba(218, 126, 92, 0.30)",
      "rgba(241, 239, 233, 0)",
    ],
  },
  {
    baseYRatio: 0.4,
    amplitude: 70,
    frequency: 0.0025,
    speed: 0.012,
    phase: 1.2,
    thickness: 140,
    colorStops: [
      "rgba(241, 239, 233, 0)",
      "rgba(241, 239, 233, 0.12)",
      "rgba(241, 239, 233, 0)",
    ],
  },
];

/**
 * Flowing Volumetric Aurora & Interactive Studio Light Canvas (Linear / Apple Dark Studio style).
 * - Multi-layered fluid amber/terracotta (#C86A4A) & slate-blue (#587AA8) volumetric ribbons
 * - Smooth spring-damped mouse spotlight & wave inflection on desktop
 * - Subtle crisp foreground silk light crest lines + zero gradient banding via film grain
 */
export default function AmbientBackground() {
  const auroraCanvasRef = useRef<HTMLCanvasElement>(null);
  const crestCanvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const auroraCanvas = auroraCanvasRef.current;
    const crestCanvas = crestCanvasRef.current;
    if (!auroraCanvas || !crestCanvas) return;

    const aCtx = auroraCanvas.getContext("2d");
    const cCtx = crestCanvas.getContext("2d");
    if (!aCtx || !cCtx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const pointer = {
      x: 0.72,
      y: 0.42,
      targetX: 0.72,
      targetY: 0.42,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      // Aurora renders cleanly at 0.5x scale and scales smoothly with GPU blur
      auroraCanvas.width = Math.max(320, Math.floor(width * 0.5));
      auroraCanvas.height = Math.max(240, Math.floor(height * 0.5));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      crestCanvas.width = Math.floor(width * dpr);
      crestCanvas.height = Math.floor(height * dpr);
      crestCanvas.style.width = `${width}px`;
      crestCanvas.style.height = `${height}px`;
      cCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.targetX = e.clientX / Math.max(1, width);
      pointer.targetY = e.clientY / Math.max(1, height);
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
      pointer.targetX = 0.72;
      pointer.targetY = 0.42;
    };

    resize();
    window.addEventListener("resize", resize);
    if (window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("mouseleave", onMouseLeave);
    }

    let time = 0;

    const drawFrame = (animate: boolean) => {
      // Smoothly ease cursor position for fluid inertia
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      const scrollFactor = Math.min(1.5, window.scrollY / Math.max(1, height));

      // ── Layer 1: Volumetric Aurora Mesh (offscreen-res GPU blurred) ──────
      const aw = auroraCanvas.width;
      const ah = auroraCanvas.height;
      aCtx.clearRect(0, 0, aw, ah);
      aCtx.globalCompositeOperation = "lighter";

      // Interactive moving studio spotlight pooled around cursor/hero right
      const spotX = pointer.x * aw;
      const spotY = pointer.y * ah;
      const spotRadius = Math.max(aw, ah) * 0.48;
      const spotGrad = aCtx.createRadialGradient(
        spotX,
        spotY,
        0,
        spotX,
        spotY,
        spotRadius
      );
      spotGrad.addColorStop(0, "rgba(224, 138, 109, 0.24)");
      spotGrad.addColorStop(0.38, "rgba(200, 106, 74, 0.11)");
      spotGrad.addColorStop(0.7, "rgba(88, 122, 168, 0.05)");
      spotGrad.addColorStop(1, "rgba(16, 17, 20, 0)");
      aCtx.fillStyle = spotGrad;
      aCtx.fillRect(0, 0, aw, ah);

      // Orbiting warm terracotta & cool slate volumetric studio pools
      const orb1X = aw * (0.74 + Math.sin(time * 0.45) * 0.08);
      const orb1Y = ah * (0.38 + Math.cos(time * 0.38) * 0.09 - scrollFactor * 0.08);
      const orb1 = aCtx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, aw * 0.46);
      orb1.addColorStop(0, "rgba(200, 106, 74, 0.34)");
      orb1.addColorStop(0.45, "rgba(200, 106, 74, 0.12)");
      orb1.addColorStop(1, "rgba(16, 17, 20, 0)");
      aCtx.fillStyle = orb1;
      aCtx.fillRect(0, 0, aw, ah);

      const orb2X = aw * (0.24 + Math.cos(time * 0.35) * 0.09);
      const orb2Y = ah * (0.66 + Math.sin(time * 0.42) * 0.08);
      const orb2 = aCtx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, aw * 0.48);
      orb2.addColorStop(0, "rgba(76, 107, 148, 0.26)");
      orb2.addColorStop(0.5, "rgba(76, 107, 148, 0.08)");
      orb2.addColorStop(1, "rgba(16, 17, 20, 0)");
      aCtx.fillStyle = orb2;
      aCtx.fillRect(0, 0, aw, ah);

      // Flowing volumetric silk ribbons
      const scaleY = ah / Math.max(1, height);
      const stepX = 16;

      for (const r of RIBBONS) {
        const ribbonPhase = time * (r.speed * 75) + r.phase;
        const thick = r.thickness * scaleY;
        const centerY =
          ah * (r.baseYRatio - scrollFactor * 0.06) +
          (pointer.y - 0.5) * 28 * scaleY;

        aCtx.beginPath();
        const topPoints: [number, number][] = [];
        const botPoints: [number, number][] = [];

        for (let x = -20; x <= aw + 20; x += stepX) {
          const worldX = x * 2;
          const wave =
            Math.sin(worldX * r.frequency + ribbonPhase) * r.amplitude * scaleY +
            Math.cos(worldX * r.frequency * 1.65 - ribbonPhase * 0.7) *
              (r.amplitude * 0.42 * scaleY);

          // Cursor inflection bend
          const dx = x - spotX;
          const inflect =
            Math.exp(-(dx * dx) / (aw * aw * 0.08)) *
            ((pointer.y - 0.5) * 42 * scaleY);

          const y = centerY + wave + inflect;
          const localThick =
            thick * (0.72 + 0.35 * Math.sin(worldX * 0.0014 + ribbonPhase * 0.5));
          topPoints.push([x, y - localThick * 0.5]);
          botPoints.push([x, y + localThick * 0.5]);
        }

        aCtx.moveTo(topPoints[0][0], topPoints[0][1]);
        for (let i = 1; i < topPoints.length; i++) {
          aCtx.lineTo(topPoints[i][0], topPoints[i][1]);
        }
        for (let i = botPoints.length - 1; i >= 0; i--) {
          aCtx.lineTo(botPoints[i][0], botPoints[i][1]);
        }
        aCtx.closePath();

        const grad = aCtx.createLinearGradient(
          0,
          centerY - thick,
          0,
          centerY + thick
        );
        grad.addColorStop(0, r.colorStops[0]);
        grad.addColorStop(0.5, r.colorStops[1]);
        grad.addColorStop(1, r.colorStops[2]);
        aCtx.fillStyle = grad;
        aCtx.fill();
      }

      aCtx.globalCompositeOperation = "source-over";

      // ── Layer 2: Crisp Foreground Silk Light Fold Crests ─────────────────
      cCtx.clearRect(0, 0, width, height);
      const crestStep = width < 768 ? 20 : 12;
      const mousePxX = pointer.x * width;
      const mousePxY = pointer.y * height;

      for (let i = 0; i < 3; i++) {
        const yAnchor = height * (0.26 + i * 0.24 - scrollFactor * 0.05);
        const speed = i === 1 ? -0.65 : 0.8 + i * 0.15;

        cCtx.beginPath();
        for (let x = 0; x <= width + crestStep; x += crestStep) {
          let y =
            yAnchor +
            Math.sin(x * (0.0017 + i * 0.0003) + time * speed + i * 1.4) *
              (42 + i * 14) +
            Math.cos(x * 0.0031 - time * 0.55 + i) * 20;

          if (pointer.active) {
            const d = Math.hypot(x - mousePxX, y - mousePxY);
            if (d < 260) {
              const pull = (1 - d / 260) * 26;
              y += y > mousePxY ? pull : -pull;
            }
          }

          if (x === 0) cCtx.moveTo(x, y);
          else cCtx.lineTo(x, y);
        }

        const crestGrad = cCtx.createLinearGradient(0, 0, width, 0);
        if (i === 1) {
          crestGrad.addColorStop(0, "rgba(88, 122, 168, 0)");
          crestGrad.addColorStop(0.35, "rgba(130, 164, 210, 0.16)");
          crestGrad.addColorStop(0.75, "rgba(241, 239, 233, 0.12)");
          crestGrad.addColorStop(1, "rgba(88, 122, 168, 0)");
        } else {
          crestGrad.addColorStop(0, "rgba(200, 106, 74, 0)");
          crestGrad.addColorStop(0.3, "rgba(224, 138, 109, 0.18)");
          crestGrad.addColorStop(0.7, "rgba(200, 106, 74, 0.22)");
          crestGrad.addColorStop(1, "rgba(200, 106, 74, 0)");
        }

        cCtx.strokeStyle = crestGrad;
        cCtx.lineWidth = i === 0 ? 1.35 : 1.0;
        cCtx.stroke();
      }

      if (animate) {
        time += 0.012;
        if (!document.hidden) {
          animId = requestAnimationFrame(() => drawFrame(true));
        }
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !prefersReducedMotion) {
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(() => drawFrame(true));
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    drawFrame(!prefersReducedMotion);

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#101114]"
      aria-hidden="true"
    >
      {/* Silky Volumetric Aurora Layer */}
      <canvas
        ref={auroraCanvasRef}
        className="absolute inset-0 w-full h-full blur-[54px] saturate-125 opacity-95"
      />

      {/* Delicate Crisp Silk Light Caustic Curves */}
      <canvas ref={crestCanvasRef} className="absolute inset-0 w-full h-full" />

      {/* Readability Protection Vignette (keeps left typography crisp) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 72% 45%, transparent 18%, rgba(16, 17, 20, 0.42) 100%)",
        }}
      />

      {/* Tactile Editorial Film Grain */}
      <div className="absolute inset-0 editorial-grain opacity-65" />
    </div>
  );
}
