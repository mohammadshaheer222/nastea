'use client';

import React, { useEffect, useRef } from 'react';

interface FloatingPoly {
  nx: number;
  ny: number;
  size: number;
  speed: number;
  offset: number;
}

const POLYS: FloatingPoly[] = [
  { nx: 0.16, ny: 0.25, size: 32, speed: 0.7, offset: 0 },
  { nx: 0.84, ny: 0.72, size: 38, speed: 0.6, offset: 1.4 },
  { nx: 0.24, ny: 0.78, size: 22, speed: 0.85, offset: 2.6 },
  { nx: 0.76, ny: 0.22, size: 26, speed: 0.75, offset: 3.8 },
  { nx: 0.52, ny: 0.18, size: 19, speed: 0.9, offset: 5.1 },
  { nx: 0.47, ny: 0.81, size: 21, speed: 0.65, offset: 0.9 },
];

export default function HeroFloatingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 28;
      pointerRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 20;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);

    const start = performance.now();

    const drawFacetedGem = (
      cx: number,
      cy: number,
      r: number,
      rot: number,
      tilt: number
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);

      const sides = 6;
      const pts: [number, number][] = [];
      for (let i = 0; i < sides; i++) {
        const angle = (i / sides) * Math.PI * 2;
        const rx = Math.cos(angle) * r;
        const ry = Math.sin(angle) * r * (0.78 + 0.22 * Math.cos(tilt));
        pts.push([rx, ry]);
      }

      // Outer crystal facet fill
      const grad = ctx.createLinearGradient(-r, -r, r, r);
      grad.addColorStop(0, 'rgba(255, 224, 51, 0.36)');
      grad.addColorStop(0.55, 'rgba(255, 224, 51, 0.16)');
      grad.addColorStop(1, 'rgba(23, 170, 92, 0.28)');

      ctx.beginPath();
      pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 224, 51, 0.32)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Inner faceted lines
      const innerR = r * 0.46;
      const ox = Math.sin(tilt) * (r * 0.15);
      const oy = Math.cos(tilt) * (r * 0.12);
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const angle = (i / sides) * Math.PI * 2;
        const ix = ox + Math.cos(angle) * innerR;
        const iy = oy + Math.sin(angle) * innerR;
        ctx.moveTo(pts[i][0], pts[i][1]);
        ctx.lineTo(ix, iy);
      }
      ctx.strokeStyle = 'rgba(255, 224, 51, 0.22)';
      ctx.stroke();

      ctx.restore();
    };

    const render = (now: number) => {
      const t = prefersReduced ? 0 : (now - start) / 1000;
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.04;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      for (const poly of POLYS) {
        const phase = t * poly.speed + poly.offset;
        const cx =
          poly.nx * width +
          Math.cos(phase * 0.7) * 16 +
          pointerRef.current.x * (poly.size / 30);
        const cy =
          poly.ny * height +
          Math.sin(phase) * 20 +
          pointerRef.current.y * (poly.size / 30);
        drawFacetedGem(cx, cy, poly.size, phase * 0.45, phase * 0.6);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 opacity-75">
      <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />
    </div>
  );
}
