"use client";
import { useEffect, useRef, useState } from "react";
import { Rotate3D, Pause, Play, RotateCcw } from "lucide-react";

// Depth landmarks are in the reference's 320 x 400 coordinate space.
// Each entry controls a local volume (cx, cy, rx, ry, relief).
const landmarks = [
  [131, 84, 88, 71, 47],
  [195, 80, 74, 65, 23],
  [82, 60, 48, 46, 22],
  [101, 114, 57, 27, 14],
  [133, 110, 27, 11, 10],
  [73, 113, 17, 9, 8],
  [107, 125, 24, 10, -9],
  [69, 126, 11, 9, -6],
  [89, 132, 10, 24, 16],
  [75, 146, 14, 12, 24],
  [97, 147, 9, 7, 5],
  [129, 150, 31, 24, 16],
  [89, 167, 25, 12, 13],
  [94, 177, 22, 8, 8],
  [102, 197, 27, 18, 19],
  [151, 192, 36, 21, 5],
  [204, 149, 15, 23, 12],
  [202, 143, 8, 13, -6],
  [128, 243, 20, 56, 9],
  [171, 239, 13, 43, 9],
  [122, 299, 70, 34, 14],
  [64, 309, 48, 16, 7],
  [222, 325, 59, 17, 8],
];
function relief(x: number, y: number) {
  const ellipsoid = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    h: number,
  ) =>
    h * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2));
  let z = Math.max(
    ellipsoid(157, 107, 133, 106, 50),
    ellipsoid(134, 151, 82, 75, 73),
    ellipsoid(160, 238, 72, 111, 46),
    ellipsoid(152, 333, 163, 62, 43),
  );
  for (const [cx, cy, rx, ry, h] of landmarks) {
    const q = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    if (q < 6) z += h * Math.exp(-q);
  }
  return z;
}
const clamp = (x: number, n: number) => Math.max(-n, Math.min(n, x));

function sample(image: HTMLImageElement, width: number) {
  const buffer = document.createElement("canvas");
  buffer.width = width;
  buffer.height = Math.round(width * 1.25);
  const brush = buffer.getContext("2d")!;
  brush.drawImage(image, 0, 0, width, buffer.height);
  const pixels = brush.getImageData(0, 0, width, buffer.height).data;
  const xyz = new Float32Array(width * buffer.height * 3),
    colors = new Uint32Array(width * buffer.height);
  const grid = new Float32Array(161 * 201);
  for (let j = 0; j <= 200; j++)
    for (let i = 0; i <= 160; i++) grid[j * 161 + i] = relief(i * 2, j * 2);
  let count = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    const blue = pixels[i + 2];
    if (blue < 36) continue;
    const x = (((i / 4) % width) * 320) / width,
      y = (Math.floor(i / 4 / width) * 320) / width;
    const u = x * 0.5,
      v = y * 0.5,
      a = u % 1,
      b = v % 1,
      j = Math.floor(u) + Math.floor(v) * 161;
    const depth =
      (1 - b) * ((1 - a) * grid[j] + a * grid[j + 1]) +
      b * ((1 - a) * grid[j + 161] + a * grid[j + 162]);
    const scatter = depth < 10 ? 65 : 3;
    xyz[count * 3] = x - 159;
    xyz[count * 3 + 1] = y - 196;
    xyz[count * 3 + 2] =
      depth - 65 + (Math.random() - 0.5) * scatter + blue * 0.022;
    colors[count] =
      (255 << 24) |
      (Math.min(255, blue * 1.18) << 16) |
      (Math.min(255, pixels[i + 1] * 1.18) << 8) |
      pixels[i];
    count++;
  }
  return { xyz, colors, count };
}
export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null),
    [paused, pause] = useState(false);
  const state = useRef({
    x: 0,
    y: 0,
    tx: 0,
    ty: 0,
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
      s = state.current;
    pause(matchMedia("(prefers-reduced-motion: reduce)").matches);
    let visible = false,
      id = 0,
      last = 0,
      time = 0,
      dirty = true,
      disposed = false;
    const image = new Image();
    image.src = "/portrait.webp";
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      if (visible && cloud) id = requestAnimationFrame(draw);
      else cancelAnimationFrame(id);
    });
    let cloud: ReturnType<typeof sample>;
    const mobile = window.matchMedia("(max-width: 720px)").matches;
    const width = mobile ? 520 : 800,
      height = (width * 5) / 4;
    el.width = width;
    el.height = height;
    const frame = ctx.createImageData(width, height),
      rgb = new Uint32Array(frame.data.buffer),
      zbuf = new Float32Array(rgb.length);
    image
      .decode()
      .then(() => {
        if (disposed) return;
        cloud = sample(image, width);
        observer.observe(el);
      })
      .catch(() => {
        el.style.visibility = "hidden";
      });
    function draw(now: number) {
      if (!visible || disposed) return;
      id = requestAnimationFrame(draw);
      if (now - last < 33) return;
      const dt = Math.min(60, now - last);
      last = now;
      const animate = !s.drag && !s.paused;
      if (
        !dirty &&
        s.paused &&
        Math.abs(s.y - s.ty) + Math.abs(s.x - s.tx) < 0.0003
      )
        return;
      if (animate) time += dt * 0.0006;
      const yaw = clamp(s.ty + (animate ? Math.sin(time) * 0.135 : 0), 0.44),
        pitch = clamp(
          s.tx + (animate ? Math.sin(time * 0.75) * 0.042 : 0),
          0.24,
        );
      s.x += (pitch - s.x) * 0.16;
      s.y += (yaw - s.y) * 0.16;
      const a = Math.cos(s.y),
        b = Math.sin(s.y),
        c = Math.cos(s.x),
        d = Math.sin(s.x);
      rgb.fill(0);
      zbuf.fill(-200);
      const { xyz, colors, count } = cloud;
      // Project each 3D point independently. A depth buffer hides occluded points.
      for (let i = 0, j = 0; i < count; i++, j += 3) {
        const x = xyz[j],
          y = xyz[j + 1],
          z = xyz[j + 2];
        const h = z * a - x * b,
          depth = h * c + y * d;
        const scale = ((width / 320) * 1200) / (1200 - depth);
        const col = ((x * a + z * b) * scale + width * 0.5) | 0,
          row = ((y * c - h * d) * scale + height * 0.5) | 0;
        if (col < 0 || col >= width - 1 || row < 0 || row >= height - 1)
          continue;
        const p = row * width + col,
          color = colors[i];
        if (depth >= zbuf[p]) {
          rgb[p] = color;
          zbuf[p] = depth;
        }
        if (depth >= zbuf[p + 1]) {
          rgb[p + 1] = color;
          zbuf[p + 1] = depth;
        }
        if (depth >= zbuf[p + width]) {
          rgb[p + width] = color;
          zbuf[p + width] = depth;
        }
      }
      ctx.putImageData(frame, 0, 0);
      if (dirty) {
        el.classList.add("rendered");
        dirty = false;
      }
    }
    return () => {
      disposed = true;
      cancelAnimationFrame(id);
      observer.disconnect();
    };
  }, []);
  function end() {
    state.current.drag = false;
  }
  return (
    <div className="scene">
      <div className="dust" />
      <div className="portraitStage">
        <img src="/portrait.webp" alt="" fetchPriority="high" />
        <canvas
          ref={ref}
          tabIndex={0}
          role="img"
          aria-label="Blue 3D particle portrait of David. Drag or use arrow keys to rotate."
          onKeyDown={(e) => {
            const s = state.current;
            if (e.key.startsWith("Arrow")) {
              e.preventDefault();
              s.ty +=
                e.key === "ArrowRight"
                  ? 0.11
                  : e.key === "ArrowLeft"
                    ? -0.11
                    : 0;
              s.tx +=
                e.key === "ArrowUp" ? 0.11 : e.key === "ArrowDown" ? -0.11 : 0;
              s.ty = clamp(s.ty, 0.39);
              s.tx = clamp(s.tx, 0.21);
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
            s.ty = clamp(s.ty + (e.clientX - s.lastX) * 0.003, 0.39);
            s.tx = clamp(s.tx - (e.clientY - s.lastY) * 0.003, 0.21);
            s.lastX = e.clientX;
            s.lastY = e.clientY;
          }}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
        />
      </div>
      <div className="controls">
        <Rotate3D size={17} />
        Drag to rotate
        <button
          aria-label={paused ? "Play rotation" : "Pause rotation"}
          onClick={() => {
            const s = state.current;
            s.tx = s.x;
            s.ty = s.y;
            pause(!paused);
          }}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
        <button
          aria-label="Center portrait"
          onClick={() => {
            state.current.tx = 0;
            state.current.ty = 0;
          }}
        >
          <RotateCcw size={14} />
        </button>
      </div>
    </div>
  );
}
