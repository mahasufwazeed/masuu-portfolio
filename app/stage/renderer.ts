import type { Shape } from "./shapes";

const vertex = `
attribute vec3 a, b, seed;
attribute vec2 toneA, toneB;
uniform float mixing, size, unit, swirl;
uniform vec2 turn, center, screen, pointer;
uniform float push;
varying vec2 tone;
varying float near;
void main() {
  // Each point leaves a little later than the last, so shapes pour into each other.
  float p = clamp((mixing - seed.x * 0.38) / 0.62, 0.0, 1.0);
  p = p * p * (3.0 - 2.0 * p);
  float arc = sin(p * 3.14159265);
  vec3 q = mix(a, b, p);
  q += (seed - 0.5) * arc * 210.0 * swirl;
  float s = arc * (0.5 + seed.y) * 1.3 * swirl;
  q.xz = mat2(cos(s), -sin(s), sin(s), cos(s)) * q.xz;
  float cy = cos(turn.y), sy = sin(turn.y), cx = cos(turn.x), sx = sin(turn.x);
  float x = q.x * cy + q.z * sy, z = q.z * cy - q.x * sy;
  float y = q.y * cx + z * sx;
  z = z * cx - q.y * sx;
  vec2 away = vec2(x, y) - pointer;
  float f = push * exp(-dot(away, away) / 1500.0);
  vec2 moved = vec2(x, y) + away * f * 0.9;
  z += f * 46.0;
  float scale = 1200.0 / (1200.0 - z);
  vec2 at = moved * scale * unit;
  gl_Position = vec4((at + center) / screen * 2.0, -z / 1000.0, 1.0);
  gl_PointSize = size * scale * (1.0 + arc * 0.25);
  tone = mix(toneA, toneB, p);
  near = clamp(z / 260.0 + 0.72, 0.45, 1.0);
}`;
const fragment = `
precision mediump float;
uniform vec3 low, mid, high, accentLow, accentHigh;
varying vec2 tone;
varying float near;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  if (dot(d, d) > 0.27) discard;
  float l = tone.x * near;
  vec3 plain = l < 0.55 ? mix(low, mid, l / 0.55) : mix(mid, high, (l - 0.55) / 0.45);
  vec3 lit = mix(accentLow, accentHigh, l);
  gl_FragColor = vec4(mix(plain, lit, tone.y), 1.0);
}`;

export type Palette = Record<
  "low" | "mid" | "high" | "accentLow" | "accentHigh",
  [number, number, number]
>;
export type Frame = {
  /** 0 is the first shape, 1 the second. 1.5 is halfway to the third. */
  at: number;
  pitch: number;
  yaw: number;
  /** Where the shape sits, in CSS pixels from the middle of the canvas. */
  x: number;
  y: number;
  /** CSS pixels per shape unit. */
  unit: number;
  pointer: [number, number];
  push: number;
  swirl: number;
};

export function createRenderer(canvas: HTMLCanvasElement, count: number) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      return null;
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0, 0, 0, 0);

  const attr = Object.fromEntries(
    ["a", "b", "seed", "toneA", "toneB"].map((n) => {
      const at = gl.getAttribLocation(program, n);
      gl.enableVertexAttribArray(at);
      return [n, at];
    }),
  );
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  const u = (n: string) => (uniforms[n] ??= gl.getUniformLocation(program, n));
  const upload = (data: Float32Array | Uint8Array) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  };
  const seeds = new Float32Array(count * 3);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  upload(seeds);
  gl.vertexAttribPointer(attr.seed, 3, gl.FLOAT, false, 0, 0);

  const shapes: { pos: WebGLBuffer; tone: WebGLBuffer }[] = [];
  let bound = -1,
    ratio = 1;
  return {
    set(index: number, shape: Shape) {
      const old = shapes[index];
      if (old) {
        gl.deleteBuffer(old.pos);
        gl.deleteBuffer(old.tone);
      }
      shapes[index] = { pos: upload(shape.pos), tone: upload(shape.tone) };
      bound = -1;
    },
    has: (index: number) => !!shapes[index],
    palette(p: Palette) {
      for (const k in p) gl.uniform3fv(u(k), p[k as keyof Palette]);
    },
    resize(width: number, height: number, dpr: number) {
      ratio = dpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u("screen"), canvas.width, canvas.height);
    },
    draw(f: Frame) {
      const last = shapes.length - 1,
        from = Math.min(Math.max(0, Math.floor(f.at)), last),
        to = Math.min(from + 1, last);
      if (!shapes[from] || !shapes[to]) return;
      if (bound !== from) {
        bound = from;
        for (const [name, i] of [
          ["a", from],
          ["b", to],
        ] as const) {
          gl.bindBuffer(gl.ARRAY_BUFFER, shapes[i].pos);
          gl.vertexAttribPointer(attr[name], 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, shapes[i].tone);
          gl.vertexAttribPointer(
            attr["tone" + name.toUpperCase()],
            2,
            gl.UNSIGNED_BYTE,
            true,
            0,
            0,
          );
        }
      }
      gl.uniform1f(u("mixing"), f.at - from);
      gl.uniform1f(u("swirl"), f.swirl);
      gl.uniform2f(u("turn"), f.pitch, f.yaw);
      gl.uniform2f(u("center"), f.x * ratio, f.y * ratio);
      gl.uniform1f(u("unit"), f.unit * ratio);
      gl.uniform1f(u("size"), Math.max(1.35, f.unit * 1.08) * ratio);
      gl.uniform2f(u("pointer"), f.pointer[0], f.pointer[1]);
      gl.uniform1f(u("push"), f.push);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, count);
    },
    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
