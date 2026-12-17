import { useEffect, useRef } from "react";
import { colors, withAlpha } from "../constants/colors";

type Star = {
  x: number;
  y: number;
  z: number;
  pz: number;
  color: string;
  size: number;
  phase: number;
};

type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

type ColorChoice = { color: string; weight: number };

const CRUISE_SPEED = 0.0006;
const WARP_SPEED = 0.026;
const STREAK_THRESHOLD = 0.003;

function pickColor(choices: ColorChoice[]) {
  let roll = Math.random();
  for (const entry of choices) {
    roll -= entry.weight;
    if (roll <= 0) {
      return entry.color;
    }
  }
  return choices[0].color;
}

function spawn(star: Star, anywhere: boolean, choices: ColorChoice[]) {
  star.x = Math.random() * 2 - 1;
  star.y = Math.random() * 2 - 1;
  star.z = anywhere ? Math.random() * 0.95 + 0.05 : 1;
  star.pz = star.z;
  star.color = pickColor(choices);
  star.size = Math.random() * 1.1 + 0.35;
  star.phase = Math.random() * Math.PI * 2;
}

function createStar(choices: ColorChoice[]): Star {
  const star: Star = { x: 0, y: 0, z: 1, pz: 1, color: choices[0].color, size: 1, phase: 0 };
  spawn(star, true, choices);
  return star;
}

type StarfieldProps = {
  /** Hyperspace mode — stars streak past at high speed. */
  warp?: boolean;
};

function Starfield({ warp = false }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const warpRef = useRef(warp);

  useEffect(() => {
    warpRef.current = warp;
  }, [warp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Star tints from the theme (src/constants/colors.ts)
    const starColors: ColorChoice[] = [
      { color: colors.fg, weight: 0.62 },
      { color: colors.accent2, weight: 0.24 },
      { color: colors.accent3, weight: 0.14 },
    ];

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let last = performance.now();
    let speed = warpRef.current && !reduceMotion ? WARP_SPEED : CRUISE_SPEED;
    let boost = 0;
    let pointerX = 0;
    let pointerY = 0;
    let offsetX = 0;
    let offsetY = 0;
    let lastScroll = window.scrollY;
    let meteor: Meteor | null = null;
    let nextMeteor = last + 5000;

    const draw = (now: number, dt: number) => {
      const scale = Math.max(width, height) * 0.5;
      const cx = width / 2 - offsetX * 40;
      const cy = height / 2 - offsetY * 40;
      const streaking = speed > STREAK_THRESHOLD;

      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        star.pz = star.z;
        star.z -= speed * dt;

        if (star.z <= 0.02) {
          spawn(star, false, starColors);
          continue;
        }

        const sx = cx + (star.x / star.z) * scale;
        const sy = cy + (star.y / star.z) * scale;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
          spawn(star, false, starColors);
          continue;
        }

        const depth = 1 - star.z;
        const twinkle = 0.75 + 0.25 * Math.sin(now * 0.002 + star.phase);
        const radius = star.size * (0.3 + depth * 1.6);

        ctx.globalAlpha = Math.min(1, depth * 1.3) * twinkle;

        if (streaking) {
          const px = cx + (star.x / star.pz) * scale;
          const py = cy + (star.y / star.pz) * scale;
          ctx.strokeStyle = star.color;
          ctx.lineWidth = radius;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        } else if (radius < 1.1) {
          ctx.fillStyle = star.color;
          ctx.fillRect(sx - radius, sy - radius, radius * 2, radius * 2);
        } else {
          ctx.fillStyle = star.color;
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Occasional shooting star in the accent colour
      if (!reduceMotion && !warpRef.current && !meteor && now > nextMeteor) {
        const direction = Math.random() < 0.5 ? -1 : 1;
        meteor = {
          x: width * (0.2 + Math.random() * 0.6),
          y: height * Math.random() * 0.35,
          vx: direction * (6 + Math.random() * 4),
          vy: 2.5 + Math.random() * 2,
          life: 1,
        };
        nextMeteor = now + 7000 + Math.random() * 8000;
      }

      if (meteor) {
        meteor.x += meteor.vx * dt;
        meteor.y += meteor.vy * dt;
        meteor.life -= 0.014 * dt;

        const tailX = meteor.x - meteor.vx * 14;
        const tailY = meteor.y - meteor.vy * 14;
        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        gradient.addColorStop(0, withAlpha(colors.accent, Math.max(0, meteor.life)));
        gradient.addColorStop(1, withAlpha(colors.accent, 0));

        ctx.globalAlpha = 1;
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        if (meteor.life <= 0) {
          meteor = null;
        }
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(140, Math.min(520, Math.round((width * height) / 3400)));
      stars = Array.from({ length: count }, () => createStar(starColors));

      if (reduceMotion) {
        draw(performance.now(), 0);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;

      const target = warpRef.current ? WARP_SPEED : CRUISE_SPEED + boost;
      speed += (target - speed) * (warpRef.current ? 0.06 : 0.045) * dt;
      boost *= Math.pow(0.9, dt);
      offsetX += (pointerX - offsetX) * 0.04 * dt;
      offsetY += (pointerY - offsetY) * 0.04 * dt;

      draw(now, dt);
      frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX / width - 0.5;
      pointerY = event.clientY / height - 0.5;
    };

    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.min(0.02, boost + Math.abs(y - lastScroll) * 0.000012);
      lastScroll = y;
    };

    resize();
    window.addEventListener("resize", resize);

    if (!reduceMotion) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="space-canvas" />;
}

export default Starfield;
