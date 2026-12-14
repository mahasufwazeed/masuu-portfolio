"use client";
import { useEffect, useRef, useState } from "react";
import { Rotate3D, Pause, Play } from "lucide-react";

const tau = 2 * Math.PI;
// Closed trefoil with a tubular cross section, sampled in world coordinates.
function path(t: number) {
  return [
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -1.22 * Math.sin(3 * t),
  ];
}
function normalize(v: number[]) {
  const l = Math.hypot(...v);
  return v.map((a) => a / l);
}
function cross([a, b, c]: number[], [x, y, z]: number[]) {
  return [b * z - c * y, c * x - a * z, a * y - b * x];
}
function build() {
  return Array.from({ length: 270 }, (_, i) => {
    const t = (tau * i) / 270,
      center = path(t),
      tangent = normalize(path(t + 0.0001).map((x, k) => x - center[k]));
    const u = normalize(cross(tangent, [0, 0, 1])),
      v = cross(tangent, u);
    return { center, u, v, r: 0.67 + 0.105 * Math.sin(t * 6 + 0.8), i };
  });
}
export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null),
    [paused, pause] = useState(false);
  const state = useRef({
    x: -0.19,
    y: 0.25,
    tx: -0.19,
    ty: 0.25,
    drag: false,
    lastX: 0,
    lastY: 0,
    paused: false,
  });
  useEffect(() => {
    state.current.paused = paused;
  }, [paused]);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d", { willReadFrequently: true })!,
      s = state.current,
      rings = build();
    pause(matchMedia("(prefers-reduced-motion: reduce)").matches);
    let id = 0,
      last = 0,
      visible = false,
      dirty = true;
    const resize = new ResizeObserver(() => {
      el.width = el.height = Math.min(
        1024,
        Math.round(el.clientWidth * Math.min(devicePixelRatio, 1.65)),
      );
      dirty = true;
    });
    resize.observe(el);
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        last = 0;
        id = requestAnimationFrame(render);
      } else cancelAnimationFrame(id);
    });
    observer.observe(el);
    const stars = Array.from({ length: 150 }, (_, i) => [
      Math.sin(i * 33) * 3.98,
      Math.cos(i * 61) * 3.98,
      Math.sin(i * 417) * 2,
    ]);
    function render(now: number) {
      if (!visible) return;
      id = requestAnimationFrame(render);
      if (now - last < 32) return;
      const dt = Math.min(48, now - last);
      last = now;
      if (!s.drag && !s.paused) s.ty += dt * 0.00019;
      if (
        !dirty &&
        s.paused &&
        Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) < 0.001
      )
        return;
      s.x += (s.tx - s.x) * 0.14;
      s.y += (s.ty - s.y) * 0.14;
      dirty = false;
      const a = Math.sin(s.x),
        b = Math.cos(s.x),
        c = Math.sin(s.y),
        d = Math.cos(s.y);
      function rotate([x, y, z]: number[]) {
        const h = z * d - x * c;
        return [x * d + z * c, y * b - h * a, y * a + h * b];
      }
      const w = el.width;
      ctx.setTransform(w / 8.3, 0, 0, w / 8.3, w / 2, w / 2);
      ctx.clearRect(-4.2, -4.2, 8.4, 8.4);
      stars.forEach((p, i) => {
        const [x, y, z] = rotate(p);
        ctx.fillStyle =
          "rgba(93,151,255," +
          Math.max(
            0,
            0.55 + z * 0.1 - 0.11 * Math.max(0, Math.hypot(x, y) - 3),
          ) +
          ")";
        ctx.beginPath();
        ctx.arc(x, y, i % 11 ? 0.011 : 0.025, 0, tau);
        ctx.fill();
      });
      const strips = rings
        .map(({ center, u, v, r, i }) => ({
          p: rotate(center),
          u: rotate(u),
          v: rotate(v),
          r,
          i,
        }))
        .sort((a, b) => a.p[2] - b.p[2]);
      for (const {
        p: [x, y, z],
        u,
        v,
        r,
        i,
      } of strips) {
        const k = 14 / (14 - z),
          cx = x * k,
          cy = y * k,
          R = r * k;
        // Singular axes of the projected circular rib.
        const nx = u[1] * v[2] - u[2] * v[1],
          ny = u[2] * v[0] - u[0] * v[2],
          nz = u[0] * v[1] - u[1] * v[0];
        const angle = Math.atan2(nx, -ny);
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          R,
          R * Math.max(0.18, Math.abs(nz)),
          angle,
          0,
          tau,
        );
        const lx = Math.cos(angle) * R,
          ly = Math.sin(angle) * R;
        const g = ctx.createLinearGradient(cx - lx, cy - ly, cx + lx, cy + ly);
        const glow = 0.5 + 0.5 * Math.sin(3 * angle + z * 1.6);
        g.addColorStop(0, "#9edfff");
        g.addColorStop(0.035, "#316eff");
        g.addColorStop(0.16, "#092bb3");
        g.addColorStop(0.38, "#040e46");
        g.addColorStop(0.48 + glow * 0.16, "#194aff");
        g.addColorStop(0.54 + glow * 0.16, "#81c7ff");
        g.addColorStop(0.63 + glow * 0.16, "#2448f7");
        g.addColorStop(0.89, "#250f96");
        g.addColorStop(1, "#ac8cff");
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.fill();
        ctx.fillStyle = "rgba(1,4,30," + Math.max(0, 0.24 - z * 0.19) + ")";
        ctx.fill();
        ctx.lineWidth = i % 5 === 0 ? 0.016 : 0.009;
        ctx.strokeStyle = "rgba(174,218,255," + (0.39 + z * 0.14) + ")";
        ctx.stroke();
      }
    }
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);
  function end() {
    state.current.drag = false;
  }
  return (
    <div className="scene">
      <div className="dust" />
      <canvas
        ref={ref}
        tabIndex={0}
        role="img"
        aria-label="Interactive 3D trefoil. Drag or use arrow keys to rotate."
        onKeyDown={(e) => {
          const s = state.current;
          if (e.key.startsWith("Arrow")) {
            e.preventDefault();
            s.ty +=
              e.key === "ArrowRight" ? 0.35 : e.key === "ArrowLeft" ? -0.35 : 0;
            s.tx +=
              e.key === "ArrowUp" ? 0.35 : e.key === "ArrowDown" ? -0.35 : 0;
          }
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          Object.assign(state.current, {
            drag: true,
            lastX: e.clientX,
            lastY: e.clientY,
          });
        }}
        onPointerMove={(e) => {
          const s = state.current;
          if (!s.drag) return;
          s.ty += (e.clientX - s.lastX) * 0.012;
          s.tx -= (e.clientY - s.lastY) * 0.012;
          s.lastX = e.clientX;
          s.lastY = e.clientY;
        }}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
      />
      <div className="controls">
        <Rotate3D size={17} />
        Drag to rotate
        <button
          aria-label={paused ? "Play rotation" : "Pause rotation"}
          onClick={() => pause(!paused)}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
    </div>
  );
}
