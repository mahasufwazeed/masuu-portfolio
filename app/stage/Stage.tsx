"use client";
import { useEffect, useRef } from "react";
import { createRenderer, type Palette } from "./renderer";
import { build } from "./build";

/** How far each shape swings, in radians. The portrait only has a front. */
const swing = [0.13, 0.13, 0.5, 0.34, 0.46, 0.5, 0.2];
const clamp = (x: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, x));
const hex = (h: string) =>
  [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [
    number,
    number,
    number,
  ];
const night: Palette = {
  low: hex("#0a1550"),
  mid: hex("#2b62ff"),
  high: hex("#b9deff"),
  accentLow: hex("#7a1609"),
  accentHigh: hex("#ff7a55"),
};
// By day the stage is a blueprint: pale points on cobalt.
const day: Palette = {
  low: hex("#2a4edb"),
  mid: hex("#a9bdff"),
  high: hex("#ffffff"),
  accentLow: hex("#c98a12"),
  accentHigh: hex("#ffd84d"),
};

/**
 * The particle portrait, and everything it turns into. It stays pinned while
 * the page scrolls, and each `[data-step]` element inside `.stage` pulls it
 * towards the next shape.
 */
export default function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);
  const drag = useRef({ yaw: 0, pitch: 0 });

  useEffect(() => {
    const canvas = ref.current!,
      box = canvas.parentElement!,
      stage = canvas.closest<HTMLElement>(".stage")!,
      steps = [...stage.querySelectorAll<HTMLElement>("[data-step]")];
    const phone = matchMedia("(max-width: 860px)"),
      still = matchMedia("(prefers-reduced-motion: reduce)");
    const count = phone.matches ? 70000 : 165000;
    const gl = createRenderer(canvas, count);
    if (!gl) return; // The masked image underneath stays visible.

    let frame = 0,
      last = 0,
      time = 0,
      at = -1,
      yaw = 0,
      pitch = 0,
      push = 0,
      seen = false,
      ready = false,
      disposed = false,
      width = 0,
      height = 0;
    const pointer: [number, number] = [9999, 9999];
    let over = false;

    const measure = () => {
      width = box.clientWidth;
      height = box.clientHeight;
      gl.resize(width, height, Math.min(devicePixelRatio || 1, 2));
      wake();
    };
    const paint = () => {
      gl.palette(
        document.documentElement.classList.contains("light") ? day : night,
      );
      wake();
    };
    /** Which shape the scroll position asks for: 0 portrait, 1 first step… */
    const wanted = () => {
      let n = 1;
      for (const s of steps) {
        const top = s.getBoundingClientRect().top / innerHeight;
        n += clamp((0.86 - top) / 0.62, 0, 1);
      }
      return Math.min(n, steps.length + 1);
    };
    const layout = () =>
      phone.matches
        ? { x: 0, y: height * 0.02, unit: Math.min(width / 370, height / 430) }
        : { x: 0, y: -height * 0.015, unit: Math.min(width / 410, height / 470) };

    function draw(now: number) {
      frame = 0;
      if (disposed || !seen || !ready) return;
      const gone = last ? now - last : 16,
        dt = Math.min(50, gone);
      last = now;
      const calm = still.matches;
      if (!calm) time += dt / 1000;
      const goal = wanted();
      // Slot 0 is dust. The page opens by gathering it into the portrait.
      if (at < 0) at = goal > 1.02 || calm ? goal : 0;
      if (calm) at = Math.round(goal);
      else if (at < 1 && goal <= 1.001) at = Math.min(1, at + Math.min(300, gone) / 2100);
      else at += (goal - at) * (1 - Math.exp(-dt / 130));
      if (Math.abs(goal - at) < 0.0006) at = goal;

      const solid = clamp(at - 1, 0, 1),
        sway = calm ? 0 : 1,
        i = Math.min(Math.floor(at), swing.length - 2),
        reach = swing[i] + (swing[i + 1] - swing[i]) * (at - i);
      const yawTo =
          drag.current.yaw + Math.sin(time * 0.6) * reach * sway,
        pitchTo =
          drag.current.pitch +
          Math.sin(time * 0.45) * (0.04 + solid * 0.03) * sway,
        ease = 1 - Math.exp(-dt / 160);
      yaw += (clamp(yawTo, -0.42 - solid * 0.4, 0.42 + solid * 0.4) - yaw) * (calm ? 1 : ease);
      pitch += (pitchTo - pitch) * (calm ? 1 : ease);
      push += ((over && !calm ? 1 : 0) - push) * (1 - Math.exp(-dt / 140));

      gl!.draw({ at, yaw, pitch, pointer, push, swirl: calm ? 0 : 1, ...layout() });
      canvas.dataset.ready = "true";
      if (!calm) wake();
    }
    function wake() {
      if (!frame && seen && ready && !disposed)
        frame = requestAnimationFrame(draw);
    }

    let stop = () => {};
    const image = new Image();
    image.src = "/portrait-points.webp";
    image
      .decode()
      .then(() => {
        if (disposed) return;
        stop = build(image, count, (slot, shape) => {
          gl.set(slot, shape);
          // Slot 1 is the portrait, which is enough to open with.
          ready ||= slot === 1;
          wake();
        });
      })
      .catch(() => {});

    const resize = new ResizeObserver(measure),
      sight = new IntersectionObserver(([e]) => {
        seen = e.isIntersecting;
        last = 0;
        wake();
      }),
      theme = new MutationObserver(paint);
    resize.observe(box);
    sight.observe(box);
    theme.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    paint();

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect(),
        l = layout();
      pointer[0] = (e.clientX - r.left - r.width / 2 - l.x) / l.unit;
      pointer[1] = -(e.clientY - r.top - r.height / 2 + l.y) / l.unit;
      over = true;
    };
    const leave = () => (over = false);
    const nudge = () => wake();
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    addEventListener("scroll", nudge, { passive: true });
    still.addEventListener("change", nudge);
    canvas.addEventListener("turned", nudge);
    return () => {
      disposed = true;
      stop();
      cancelAnimationFrame(frame);
      resize.disconnect();
      sight.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("turned", nudge);
      removeEventListener("scroll", nudge);
      still.removeEventListener("change", nudge);
    };
  }, []);

  function rotate(yaw: number, pitch: number) {
    const d = drag.current;
    d.yaw = clamp(d.yaw + yaw, -0.62, 0.62);
    d.pitch = clamp(d.pitch + pitch, -0.3, 0.3);
    ref.current?.dispatchEvent(new Event("turned"));
  }
  return (
    <div className="cloud">
      <div className="cloudStill" aria-hidden="true" />
      <canvas
        ref={ref}
        tabIndex={0}
        role="img"
        aria-label="Portrait of Mohamed made of points of light. While you scroll, the points rebuild into a rice plant, a city map, a rupee coin, a capsule and matching records. Drag or use the arrow keys to turn it."
        onKeyDown={(e) => {
          const by = {
            ArrowLeft: [-0.12, 0],
            ArrowRight: [0.12, 0],
            ArrowUp: [0, 0.1],
            ArrowDown: [0, -0.1],
          }[e.key];
          if (!by) return;
          e.preventDefault();
          rotate(by[0], by[1]);
        }}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            rotate(e.movementX * 0.0045, e.movementY * 0.003);
        }}
      />
    </div>
  );
}
