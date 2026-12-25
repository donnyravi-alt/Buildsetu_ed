import { useEffect, useRef } from "react";

interface AmbientNode {
  xFrac: number;
  yFrac: number;
  radius: number;
  phase: number;
  speed: number;
  isBrass: boolean;
  depth: number;
}

/**
 * Full-page ambient neural-network background layer.
 * Runs on a single fixed canvas behind content sections (and behind the opaque #story video stage)
 * with subtle scroll parallax and gentle pointer repulsion on desktop fine pointers.
 * Respects prefers-reduced-motion and triggers zero React re-renders.
 */
export function AmbientNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const isFinePointer =
      window.matchMedia?.("(pointer: fine)")?.matches ?? false;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let frame = 0;
    let pointer = { x: 0, y: 0, active: false };
    let nodes: AmbientNode[] = [];

    const seedNodes = () => {
      // Deterministic pseudo-random layout so the constellation stays composed & editorial
      const count = Math.max(38, Math.min(68, Math.round((width * height) / 21000)));
      nodes = Array.from({ length: count }, (_, i) => {
        const s1 = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
        const s2 = Math.sin(i * 78.233 + 1.618) * 43758.5453;
        const s3 = Math.sin(i * 39.425 + 9.113) * 43758.5453;
        const r1 = s1 - Math.floor(s1);
        const r2 = s2 - Math.floor(s2);
        const r3 = s3 - Math.floor(s3);
        return {
          xFrac: 0.03 + r1 * 0.94,
          yFrac: 0.02 + r2 * 0.96,
          radius: 0.9 + r3 * 1.45,
          phase: i * 0.87,
          speed: 0.4 + r3 * 0.55,
          isBrass: i % 8 === 0,
          depth: 0.4 + r3 * 0.8,
        };
      });
    };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
    };

    const draw = () => {
      rafId = 0;
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      const t = prefersReduced ? 0 : frame * 0.0045;
      const scrollY = window.scrollY || 0;
      const threshold = Math.min(200, Math.max(125, width * 0.145));

      const pts = nodes.map((n) => {
        const driftX = Math.sin(t * n.speed + n.phase) * 14;
        const driftY = Math.cos(t * n.speed * 0.8 + n.phase) * 11;
        // Seamless vertical wrap with restrained scroll parallax
        const parallaxOffset = scrollY * 0.08 * n.depth;
        let x = n.xFrac * width + driftX;
        let y = ((n.yFrac * height - parallaxOffset) % height + height) % height + driftY;

        if (pointer.active && isFinePointer && !prefersReduced) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 0) {
            const force = (140 - dist) / 140;
            x += (dx / dist) * force * 14;
            y += (dy / dist) * force * 14;
          }
        }
        return { x, y, radius: n.radius, phase: n.phase, isBrass: n.isBrass };
      });

      // Connections
      for (let i = 0; i < pts.length; i += 1) {
        for (let j = i + 1; j < pts.length; j += 1) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < threshold) {
            const alpha = (1 - dist / threshold) * 0.16;
            ctx.strokeStyle =
              pts[i].isBrass || pts[j].isBrass
                ? `rgba(184, 139, 85, ${(alpha * 0.9).toFixed(4)})`
                : `rgba(140, 169, 149, ${alpha.toFixed(4)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (let i = 0; i < pts.length; i += 1) {
        const p = pts[i];
        const glow = 0.34 + (Math.sin(t * 1.4 + p.phase) + 1) * 0.16;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = p.isBrass
          ? `rgba(184, 139, 85, ${(glow * 0.14).toFixed(4)})`
          : `rgba(140, 169, 149, ${(glow * 0.1).toFixed(4)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isBrass
          ? `rgba(233, 223, 201, ${(glow * 0.85).toFixed(4)})`
          : `rgba(183, 205, 185, ${(glow * 0.72).toFixed(4)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer = { x: e.clientX, y: e.clientY, active: true };
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    draw();
    window.addEventListener("resize", resize, { passive: true });
    if (isFinePointer && !prefersReduced) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("mouseleave", onPointerLeave);
    }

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
      className="sb-ambient-network"
      aria-hidden="true"
    />
  );
}
