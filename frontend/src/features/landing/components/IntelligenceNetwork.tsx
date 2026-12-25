import { useEffect, useRef } from "react";

interface NetworkNode {
  x: number;
  y: number;
  orbit: number;
  ring: number;
  size: number;
  phase: number;
}

export function IntelligenceNetwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const host = canvas.closest(".sb-hero") ?? canvas.parentElement ?? canvas;
    let frame = 0;
    let raf = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointer = { x: 0, y: 0, active: false };
    let nodes: NetworkNode[] = [];
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const isFinePointer =
      window.matchMedia?.("(pointer: fine)")?.matches ?? false;

    const createNodes = () => {
      const count = Math.max(48, Math.min(100, Math.round((width * height) / 11000)));
      nodes = Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const ring = 0.22 + ((i * 37) % 67) / 100;
        return {
          x: width * 0.5 + Math.cos(angle * 2.7) * width * 0.29 * ring,
          y: height * 0.5 + Math.sin(angle * 1.9) * height * 0.34 * ring,
          orbit: angle,
          ring,
          size: 0.8 + (i % 4) * 0.34,
          phase: i * 0.71,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    };

    const draw = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);
      const t = reduceMotion ? 0 : frame * 0.0032;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const threshold = Math.min(width, height) * 0.19;

      const positions = nodes.map((node) => {
        const a = node.orbit + t * (0.14 + node.ring * 0.07);
        const pulse = 1 + Math.sin(t * 1.7 + node.phase) * 0.035;
        let x = cx + Math.cos(a * 2.7) * width * 0.29 * node.ring * pulse;
        let y = cy + Math.sin(a * 1.9) * height * 0.34 * node.ring * pulse;
        if (pointer.active && !reduceMotion && isFinePointer) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130 && dist > 0) {
            const force = (130 - dist) / 130;
            x += (dx / dist) * force * 14;
            y += (dy / dist) * force * 14;
          }
        }
        return { x, y, size: node.size, phase: node.phase };
      });

      for (let i = 0; i < positions.length; i += 1) {
        for (let j = i + 1; j < positions.length; j += 1) {
          const dx = positions[i].x - positions[j].x;
          const dy = positions[i].y - positions[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < threshold) {
            const alpha = (1 - distance / threshold) * 0.24;
            ctx.strokeStyle = `rgba(190, 215, 194, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(positions[i].x, positions[i].y);
            ctx.lineTo(positions[j].x, positions[j].y);
            ctx.stroke();
          }
        }
      }

      positions.forEach((p, i) => {
        const glow = 0.58 + (Math.sin(t * 2 + p.phase) + 1) * 0.15;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(165, 196, 169, ${glow * 0.08})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle =
          i % 9 === 0
            ? `rgba(224, 199, 153, ${glow})`
            : `rgba(207, 225, 207, ${glow})`;
        ctx.fill();
      });

      const halo = ctx.createRadialGradient(
        cx,
        cy,
        2,
        cx,
        cy,
        Math.min(width, height) * 0.42
      );
      halo.addColorStop(0, "rgba(115, 157, 126, 0.12)");
      halo.addColorStop(1, "rgba(21, 61, 50, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, width, height);

      if (!reduceMotion) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (event: Event) => {
      const pe = event as PointerEvent;
      if (pe.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: pe.clientX - rect.left, y: pe.clientY - rect.top, active: true };
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    draw();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(canvas);
    if (isFinePointer && !reduceMotion) {
      host.addEventListener("pointermove", onPointerMove, { passive: true });
      host.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      observer?.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div className="sb-network" aria-hidden="true">
      <div className="sb-network__orbit sb-network__orbit--one" />
      <div className="sb-network__orbit sb-network__orbit--two" />
      <div className="sb-network__core">
        <span className="sb-network__core-dot" />
      </div>
      <canvas ref={canvasRef} className="sb-network__canvas" />
    </div>
  );
}
