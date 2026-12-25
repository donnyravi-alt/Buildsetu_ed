import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

/**
 * Viewport-coordinated pointer ambient glow and ripple layer for desktop fine pointers.
 * Fades out automatically when hovering the #story cinematic video section so playback stays unobstructed.
 * Disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function CursorRippleLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(pointer: fine)").matches;

    if (prefersReduced || !isFinePointer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isPointerInside = false;
    let isOverVideo = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let lastRippleX = -999;
    let lastRippleY = -999;
    let lastRippleTime = 0;
    let glowAlpha = 0;
    const ripples: Ripple[] = [];

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);

      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      const targetGlow = isPointerInside && !isOverVideo ? 1 : 0;
      glowAlpha += (targetGlow - glowAlpha) * 0.09;

      if (glowAlpha > 0.01) {
        const gradient = ctx.createRadialGradient(
          currentX,
          currentY,
          0,
          currentX,
          currentY,
          220
        );
        gradient.addColorStop(0, `rgba(184, 139, 85, ${(0.075 * glowAlpha).toFixed(4)})`);
        gradient.addColorStop(0.5, `rgba(140, 169, 149, ${(0.035 * glowAlpha).toFixed(4)})`);
        gradient.addColorStop(1, "rgba(16, 46, 38, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.055 + 0.4;
        r.alpha *= 0.945;

        if (r.alpha < 0.008 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(233, 223, 201, ${(r.alpha * (isOverVideo ? 0.06 : 0.22)).toFixed(4)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const needsMoreFrames =
        ripples.length > 0 ||
        glowAlpha > 0.01 ||
        Math.abs(targetX - currentX) > 0.5 ||
        Math.abs(targetY - currentY) > 0.5;

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const targetEl = e.target as HTMLElement | null;
      isOverVideo = Boolean(targetEl?.closest?.("#story"));

      if (!isPointerInside) {
        currentX = e.clientX;
        currentY = e.clientY;
      }
      isPointerInside = true;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isOverVideo) {
        const now = performance.now();
        const dist = Math.hypot(e.clientX - lastRippleX, e.clientY - lastRippleY);
        if (dist > 68 && now - lastRippleTime > 150) {
          if (ripples.length >= 6) ripples.shift();
          ripples.push({
            x: e.clientX,
            y: e.clientY,
            radius: 10,
            maxRadius: 112,
            alpha: 0.72,
          });
          lastRippleX = e.clientX;
          lastRippleY = e.clientY;
          lastRippleTime = now;
        }
      }
      schedule();
    };

    const onPointerLeave = () => {
      isPointerInside = false;
      schedule();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="sb-cursor-ripple"
      aria-hidden="true"
    />
  );
}
