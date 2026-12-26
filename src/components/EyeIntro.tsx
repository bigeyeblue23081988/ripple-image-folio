import { useEffect, useLayoutEffect, useRef, useState } from "react";

const SEEN_KEY = "bigeyeblue-intro";
/** Milestones in ms. */
const OPEN = 180;
const LOOK = 360;
const BLINK = 1060;
const ZOOM = 1340;
const END = 2000;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);
/** Progress of t between a and b, eased. */
const span = (t: number, a: number, b: number) => ease(clamp((t - a) / (b - a)));

function shouldPlay() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  // Someone following a link to a section goes straight there.
  if (/^#(work|our-place|services|about|contact)$/.test(window.location.hash)) return false;
  try {
    return !window.sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
}

/**
 * Opening: the eye from the logo wakes up, looks around, blinks, and its pupil
 * widens into a window onto the site. Once per visit; any input skips it.
 */
export function EyeIntro() {
  const [playing, setPlaying] = useState(shouldPlay);
  const ref = useRef<HTMLCanvasElement>(null);

  // Hold the entrance animations of the page until the pupil opens.
  useLayoutEffect(() => {
    if (!playing) return;
    const root = document.documentElement;
    root.classList.add("intro-playing");
    return () => root.classList.remove("intro-playing");
  }, [playing]);

  useLayoutEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!playing || !canvas || !ctx) return;

    const css = getComputedStyle(document.documentElement);
    const ink = `hsl(${css.getPropertyValue("--ink")})`;
    const cream = `hsl(${css.getPropertyValue("--background")})`;
    let start: number | null = null;
    let frame = 0;
    let skipped = 0;

    const draw = (t: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = ink;
      ctx.fillRect(0, 0, w, h);

      const zoom = span(t, ZOOM, END);
      const size = Math.min(w, h) * 0.24 * (1 + zoom * 0.5); // half the eye's height
      const cx = w / 2;
      const cy = h / 2;

      // 1 = open, 0 = shut
      const lid =
        span(t, OPEN, OPEN + 200) *
        (1 - span(t, BLINK, BLINK + 110) + span(t, BLINK + 140, BLINK + 260));

      if (lid < 0.04) {
        ctx.strokeStyle = cream;
        ctx.lineWidth = size * 0.17;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(cx - size * 0.8, cy - size * 0.05);
        ctx.quadraticCurveTo(cx, cy + size * 0.68, cx + size * 0.8, cy - size * 0.05);
        ctx.stroke();
        return;
      }

      // The slightly squared oval from the B of the logo.
      const eye = new Path2D();
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * Math.PI * 2;
        const p = 2 / 2.25;
        const x = cx + Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** p * size * 0.95;
        const y = cy + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** p * size;
        if (i) eye.lineTo(x, y);
        else eye.moveTo(x, y);
      }
      eye.closePath();

      // Left (as in the logo), right, then straight at you.
      const look =
        -1 +
        2 * span(t, LOOK + 110, LOOK + 300) -
        span(t, LOOK + 480, LOOK + 650);
      const px = cx + look * size * 0.27;
      const pr = size * 0.6;

      ctx.save();
      ctx.clip(eye);
      ctx.fillStyle = cream;
      ctx.fillRect(cx - size * 1.1, cy - size * 1.1, size * 2.2, size * 2.2);
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(px, cy, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // The lid lies over the eye, edge included.
      ctx.fillStyle = ink;
      ctx.fillRect(cx - size * 1.1, cy - size * 1.1, size * 2.2, size * 2.1 * (1 - lid) + size * 0.1);

      if (zoom > 0) {
        // The pupil turns into a window and swallows the screen.
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(px, cy, (Math.hypot(w, h) / 2 + 20) * zoom, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      start ??= now;
      const t = now - start + skipped;
      if (t >= ZOOM) document.documentElement.classList.remove("intro-playing");
      if (t >= END) {
        setPlaying(false);
        return;
      }
      draw(t);
      frame = requestAnimationFrame(tick);
    };
    const skip = () => {
      if (start === null) return;
      const t = performance.now() - start + skipped;
      if (t < ZOOM) skipped += ZOOM - t;
    };

    draw(0);
    frame = requestAnimationFrame(tick);
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((e) => window.removeEventListener(e, skip));
    };
  }, [playing]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private mode: the intro simply plays again next time.
    }
  }, []);

  if (!playing) return null;
  return (
    <canvas ref={ref} aria-hidden className="fixed inset-0 z-[100] h-full w-full" />
  );
}
