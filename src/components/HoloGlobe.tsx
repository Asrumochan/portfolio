import { useEffect, useRef } from "react";
import { colors, withAlpha } from "../constants/colors";

type Point = { x: number; y: number; z: number };

const POINT_COUNT = 420;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/* Evenly distributed points on a unit sphere (Fibonacci lattice) */
const SPHERE: Point[] = Array.from({ length: POINT_COUNT }, (_, i) => {
  const y = 1 - (i / (POINT_COUNT - 1)) * 2;
  const ring = Math.sqrt(1 - y * y);
  const theta = GOLDEN_ANGLE * i;
  return { x: Math.cos(theta) * ring, y, z: Math.sin(theta) * ring };
});

/* Highlighted "hub" locations linked by network arcs */
const HUBS: Point[] = [24, 97, 160, 236, 301, 371].map((index) => SPHERE[index]);

const TILT = -0.4;
const COS_TILT = Math.cos(TILT);
const SIN_TILT = Math.sin(TILT);
const ORBIT_ANGLE = -0.25;

function rotate(point: Point, cosA: number, sinA: number): Point {
  const x = point.x * cosA + point.z * sinA;
  const z1 = -point.x * sinA + point.z * cosA;
  return {
    x,
    y: point.y * COS_TILT - z1 * SIN_TILT,
    z: point.y * SIN_TILT + z1 * COS_TILT,
  };
}

function HoloGlobe() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Colours from the theme (src/constants/colors.ts)
    const fgColor = colors.fg;
    const accentColor = colors.accent;
    const accent2Color = colors.accent2;

    let size = 0;
    let angle = 0.6;
    let frame = 0;
    let last = performance.now();
    let running = false;

    const draw = (now: number) => {
      const c = size / 2;
      const r = size * 0.4;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      ctx.clearRect(0, 0, size, size);

      // Atmosphere halo
      const halo = ctx.createRadialGradient(c, c, r * 0.7, c, c, r * 1.25);
      halo.addColorStop(0, withAlpha(colors.accent, 0));
      halo.addColorStop(0.7, withAlpha(colors.accent, 0.1));
      halo.addColorStop(1, withAlpha(colors.accent3, 0));
      ctx.globalAlpha = 1;
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(c, c, r * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Dot-matrix surface
      for (const point of SPHERE) {
        const q = rotate(point, cosA, sinA);
        const front = q.z >= 0;
        const dot = front ? 1.6 : 1.1;
        ctx.globalAlpha = front ? 0.3 + q.z * 0.65 : 0.1 + (1 + q.z) * 0.12;
        ctx.fillStyle = front ? fgColor : accent2Color;
        ctx.fillRect(c + q.x * r - dot / 2, c + q.y * r - dot / 2, dot, dot);
      }

      // Network arcs between neighbouring hubs (front hemisphere only)
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1;
      for (let i = 0; i < HUBS.length; i += 1) {
        const a = HUBS[i];
        const b = HUBS[(i + 1) % HUBS.length];
        const qa = rotate(a, cosA, sinA);
        const qb = rotate(b, cosA, sinA);
        if (qa.z < 0 || qb.z < 0) {
          continue;
        }

        const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, z: (a.z + b.z) / 2 };
        const lift = 1.35 / (Math.hypot(mid.x, mid.y, mid.z) || 1);
        const qm = rotate({ x: mid.x * lift, y: mid.y * lift, z: mid.z * lift }, cosA, sinA);

        ctx.globalAlpha = 0.25 + Math.min(qa.z, qb.z) * 0.5;
        ctx.beginPath();
        ctx.moveTo(c + qa.x * r, c + qa.y * r);
        ctx.quadraticCurveTo(c + qm.x * r, c + qm.y * r, c + qb.x * r, c + qb.y * r);
        ctx.stroke();
      }

      // Pulsing hubs
      const pulse = (now % 2400) / 2400;
      for (const hub of HUBS) {
        const q = rotate(hub, cosA, sinA);
        if (q.z < 0.05) {
          continue;
        }
        const hx = c + q.x * r;
        const hy = c + q.y * r;

        ctx.globalAlpha = 1;
        ctx.fillStyle = accentColor;
        ctx.beginPath();
        ctx.arc(hx, hy, 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = (1 - pulse) * q.z;
        ctx.strokeStyle = accent2Color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(hx, hy, 3 + pulse * 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Orbit ring with a satellite
      const orbitA = r * 1.18;
      const orbitB = r * 0.36;
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(c, c, orbitA, orbitB, ORBIT_ANGLE, 0, Math.PI * 2);
      ctx.stroke();

      const t = now * 0.0006;
      const ex = orbitA * Math.cos(t);
      const ey = orbitB * Math.sin(t);
      ctx.globalAlpha = 1;
      ctx.fillStyle = fgColor;
      ctx.beginPath();
      ctx.arc(
        c + ex * Math.cos(ORBIT_ANGLE) - ey * Math.sin(ORBIT_ANGLE),
        c + ex * Math.sin(ORBIT_ANGLE) + ey * Math.cos(ORBIT_ANGLE),
        2.6,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    };

    const loop = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      angle += 0.0035 * dt;
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion) {
        return;
      }
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = wrap.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);

    // Only animate while the globe is on screen
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        start();
      } else {
        stop();
      }
    });
    visibility.observe(wrap);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
    };
  }, []);

  return (
    <div className="globe" ref={wrapRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

export default HoloGlobe;
