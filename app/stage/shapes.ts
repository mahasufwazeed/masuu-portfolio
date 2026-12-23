/**
 * Every shape is the same number of points, so any one can turn into any other.
 * Units: about 320 wide and 400 tall, centred on the origin, y up, z towards you.
 * `tone` holds two bytes per point: how bright it is, and how much accent it has.
 */
export type Shape = { pos: Float32Array; tone: Uint8Array };
/** RGBA pixels, read on the page because a worker may not have a canvas. */
export type Pixels = { data: Uint8ClampedArray; width: number; height: number };
export type Order = { count: number; face: Pixels; rupee: Pixels };

type V = [number, number, number];
const TAU = Math.PI * 2;
const rnd = Math.random;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const norm = ([x, y, z]: V): V => {
  const l = Math.hypot(x, y, z) || 1;
  return [x / l, y / l, z / l];
};
const LIGHT = norm([-0.55, 0.62, 0.56]);
function shade(n: V, base = 0.16, rim = 0.3) {
  const d = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
  return base + 0.8 * d ** 1.3 + rim * (1 - Math.abs(n[2])) ** 3;
}
const rotX = ([x, y, z]: V, a: number): V => [
  x,
  y * Math.cos(a) - z * Math.sin(a),
  y * Math.sin(a) + z * Math.cos(a),
];
const rotY = ([x, y, z]: V, a: number): V => [
  x * Math.cos(a) + z * Math.sin(a),
  y,
  -x * Math.sin(a) + z * Math.cos(a),
];
const rotZ = ([x, y, z]: V, a: number): V => [
  x * Math.cos(a) - y * Math.sin(a),
  x * Math.sin(a) + y * Math.cos(a),
  z,
];

function writer(count: number) {
  const pos = new Float32Array(count * 3),
    tone = new Uint8Array(count * 2);
  let i = 0;
  return {
    /** Points still to place. */
    left: () => count - i,
    put(p: V, light: number, accent = 0) {
      if (i >= count) return;
      pos.set(p, i * 3);
      // A little grain keeps flat areas from looking like solid plastic.
      tone[i * 2] = clamp01(light * (0.72 + rnd() * 0.5)) * 255;
      tone[i * 2 + 1] = clamp01(accent) * 255;
      i++;
    },
    done: (): Shape => ({ pos, tone }),
  };
}

/* ------------------------------------------------------------- portrait */

// Depth landmarks for the face, in the 320 x 400 space of the source image:
// centre x, centre y, radius x, radius y, height.
const landmarks = [
  [129, 72, 85, 65, 39],
  [179, 65, 52, 47, 22],
  [84, 83, 43, 39, 17],
  [166, 116, 64, 37, 14],
  [138, 137, 27, 13, 9],
  [195, 127, 21, 12, 9],
  [140, 154, 26, 12, -3],
  [197, 142, 21, 10, -3],
  [171, 156, 12, 26, 13],
  [174, 177, 15, 12, 20],
  [132, 179, 26, 22, 11],
  [205, 168, 19, 20, 9],
  [177, 201, 27, 13, 11],
  [176, 227, 32, 19, 20],
  [86, 182, 14, 24, 7],
  [161, 263, 44, 56, 12],
  [96, 308, 41, 23, 14],
  [228, 300, 39, 21, 13],
];
function relief(x: number, y: number) {
  const dome = (cx: number, cy: number, rx: number, ry: number, h: number) =>
    h * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2));
  let z = Math.max(
    dome(143, 115, 106, 110, 63),
    dome(161, 161, 83, 91, 74),
    dome(162, 251, 65, 110, 50),
    dome(160, 336, 174, 79, 46),
  );
  for (const [cx, cy, rx, ry, h] of landmarks) {
    const q = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
    if (q < 6) z += h * Math.exp(-q);
  }
  return z;
}
function portrait(count: number, { data: px, width: w, height: h }: Pixels): Shape {
  // Depth is smooth, so work it out on a coarse grid.
  const grid = new Float32Array(161 * 201);
  for (let j = 0; j <= 200; j++)
    for (let i = 0; i <= 160; i++) grid[j * 161 + i] = relief(i * 2, j * 2);
  const lit: number[] = [];
  for (let i = 0; i < w * h; i++) if (px[i * 4] > 22) lit.push(i);
  // Shuffle the start of the list, then take what is needed.
  for (let i = 0; i < Math.min(count, lit.length); i++) {
    const j = i + ((rnd() * (lit.length - i)) | 0);
    [lit[i], lit[j]] = [lit[j], lit[i]];
  }
  const pos = new Float32Array(count * 3),
    tone = new Uint8Array(count * 2);
  for (let i = 0; i < count; i++) {
    const at = lit[i % lit.length],
      x = ((at % w) * 320) / w,
      y = (Math.floor(at / w) * 320) / w,
      light = px[at * 4];
    const depth =
      grid[Math.min(200, Math.round(y / 2)) * 161 + Math.round(x / 2)];
    pos[i * 3] = x - 159;
    pos[i * 3 + 1] = 196 - y;
    pos[i * 3 + 2] =
      depth - 65 + (rnd() - 0.5) * (depth < 10 ? 65 : 3) + light * 0.022;
    // Deepen the shadows so the highlights on the face stand out.
    tone[i * 2] = Math.min(255, 330 * (light / 255) ** 1.42);
  }
  return { pos, tone };
}

/* ---------------------------------------------- AgriVeda: a rice plant */

function paddy(count: number): Shape {
  const w = writer(count);
  const bez = (a: V, b: V, c: V, d: V, t: number): V => {
    const u = 1 - t;
    return [0, 1, 2].map(
      (k) =>
        u * u * u * a[k] +
        3 * u * u * t * b[k] +
        3 * u * t * t * c[k] +
        t * t * t * d[k],
    ) as V;
  };
  const stems = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * TAU + 0.35,
      reach = 58 + ((i * 37) % 47),
      top = 112 + ((i * 53) % 74);
    const dx = Math.cos(a),
      dz = Math.sin(a) * 0.8;
    return [
      [dx * 13, -172, dz * 13],
      [dx * 24, -10, dz * 24],
      [dx * reach * 0.62, top + 84, dz * reach * 0.62],
      [dx * reach * 1.42, top - 96, dz * reach * 1.42],
    ] as V[];
  });
  const leaves = Array.from({ length: 13 }, (_, i) => {
    const a = (i / 13) * TAU + 1.1,
      reach = 58 + ((i * 41) % 74),
      top = -20 + ((i * 67) % 160);
    const dx = Math.cos(a),
      dz = Math.sin(a) * 0.8;
    return {
      line: [
        [dx * 12, -172, dz * 12],
        [dx * reach * 0.3, top - 40, dz * reach * 0.3],
        [dx * reach * 0.7, top + 44, dz * reach * 0.7],
        [dx * reach * 1.2, top + 6, dz * reach * 1.2],
      ] as V[],
      side: [-dz, 0, dx] as V,
    };
  });
  const nLeaf = count * 0.34,
    nStem = count * 0.07,
    nGrain = count * 0.42;
  for (let i = 0; i < nLeaf; i++) {
    const { line, side } = leaves[(rnd() * leaves.length) | 0],
      t = rnd(),
      across = rnd() * 2 - 1,
      width = 8.5 * Math.sin(Math.PI * Math.min(1, t * 0.93 + 0.07)) ** 0.7;
    const c = bez(line[0], line[1], line[2], line[3], t);
    // Leaves fold along the midrib, so one half catches more light.
    w.put(
      [
        c[0] + side[0] * across * width,
        c[1] + Math.abs(across) * width * 0.42,
        c[2] + side[2] * across * width,
      ],
      (across > 0 ? 0.62 : 0.3) * (0.55 + t * 0.6) +
        (Math.abs(across) < 0.09 ? 0.3 : 0),
    );
  }
  for (let i = 0; i < nStem; i++) {
    const s = stems[(rnd() * stems.length) | 0],
      t = rnd(),
      c = bez(s[0], s[1], s[2], s[3], t),
      a = rnd() * TAU,
      r = 1.9 * (1 - t * 0.6);
    w.put(
      [c[0] + Math.cos(a) * r, c[1], c[2] + Math.sin(a) * r],
      0.42 + 0.3 * Math.sin(a),
    );
  }
  const perStem = 30;
  for (let i = 0; i < nGrain; i++) {
    const at = (rnd() * stems.length) | 0,
      s = stems[at],
      g = (rnd() * perStem) | 0,
      t = 0.5 + (g / perStem) * 0.5,
      c = bez(s[0], s[1], s[2], s[3], t),
      spin = g * 2.4 + at,
      out = 6.8 * (1 - (g / perStem) * 0.6);
    const phi = Math.acos(2 * rnd() - 1),
      th = rnd() * TAU,
      n: V = [
        Math.sin(phi) * Math.cos(th),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(th),
      ];
    w.put(
      [
        c[0] + Math.cos(spin) * out + n[0] * 3.1,
        c[1] - 4 + n[1] * 8.4,
        c[2] + Math.sin(spin) * out + n[2] * 3.1,
      ],
      shade(n, 0.3, 0.2),
      1,
    );
  }
  // The flooded field: ripples spreading from the base of the plant.
  while (w.left() > 0) {
    const a = rnd() * TAU,
      ring = (rnd() * 6) | 0,
      r = 22 + ring * 25 + (rnd() + rnd() - 1) * (ring % 2 ? 3.4 : 1.8);
    w.put(
      [Math.cos(a) * r, -174 + Math.sin(a * 3 + ring) * 1.2, Math.sin(a) * r],
      (0.62 - ring * 0.085) * (0.6 + 0.4 * Math.cos(a + 2.2)),
    );
  }
  return w.done();
}

/* --------------------------------------------------- PART: a city and a pin */

function city(count: number): Shape {
  const w = writer(count);
  const tilt = (p: V): V => {
    const q = rotX(rotY(p, 0.62), 0.56);
    return [q[0], q[1] - 62, q[2]];
  };
  type Block = { x: number; z: number; w: number; d: number; h: number };
  const blocks: Block[] = [];
  const cell = 36,
    river = (x: number) => 62 + Math.sin(x * 0.021) * 30;
  for (let i = -5; i <= 5; i++)
    for (let j = -5; j <= 5; j++) {
      const x = i * cell,
        z = j * cell,
        from = Math.hypot(x, z);
      if (from > 172 || from < 20 || Math.abs(z - river(x)) < 25) continue;
      const h = 7 + (((i * 73 + j * 151 + 999) % 17) / 17) ** 2 * 44;
      blocks.push({
        x,
        z,
        w: 24 - ((i * i + j) % 3) * 3,
        d: 24 - ((j * j + i + 9) % 3) * 3,
        h: from < 60 ? h * 0.45 : h,
      });
    }
  const nBlocks = count * 0.56,
    nPin = count * 0.25,
    nRing = count * 0.08;
  for (let i = 0; i < nBlocks; i++) {
    const b = blocks[(rnd() * blocks.length) | 0],
      top = b.w * b.d,
      side = 2 * (b.w + b.d) * b.h;
    if (rnd() * (top + side) < top) {
      const u = rnd() - 0.5,
        v = rnd() - 0.5,
        edge = Math.max(Math.abs(u), Math.abs(v)) > 0.43;
      w.put(tilt([b.x + u * b.w, b.h, b.z + v * b.d]), edge ? 0.95 : 0.4);
    } else {
      const y = rnd() * b.h,
        u = rnd() - 0.5,
        face = (rnd() * 4) | 0;
      const p: V =
        face < 2
          ? [b.x + (face ? 0.5 : -0.5) * b.w, y, b.z + u * b.d]
          : [b.x + u * b.w, y, b.z + (face === 2 ? 0.5 : -0.5) * b.d];
      w.put(tilt(p), (face < 2 ? 0.26 : 0.15) + (Math.abs(u) > 0.45 ? 0.3 : 0));
    }
  }
  for (let i = 0; i < nPin; ) {
    // A sphere that narrows to a point, with a hole through the head.
    const y = rnd() * 122,
      R = 38,
      cy = 84,
      seam = cy - R * 0.52;
    const r =
      y > seam
        ? Math.sqrt(Math.max(0, R * R - (y - cy) ** 2))
        : (y / seam) * Math.sqrt(R * R - (seam - cy) ** 2);
    if (rnd() * R > r + 2) continue;
    const a = rnd() * TAU,
      p: V = [Math.cos(a) * r, y, Math.sin(a) * r];
    i++;
    if (Math.hypot(p[0], y - cy) < 15) {
      // Line the hole instead, so it reads as a tunnel.
      const b = rnd() * TAU,
        z = (rnd() * 2 - 1) * 34;
      w.put([Math.cos(b) * 15, cy + Math.sin(b) * 15 - 38, z + 6], 0.3, 0.6);
      continue;
    }
    const n = norm(
      y > seam ? [p[0], y - cy, p[2]] : [Math.cos(a), -0.55, Math.sin(a)],
    );
    w.put([p[0], y - 38, p[2] + 6], shade(n, 0.32, 0.25), 1);
  }
  for (let i = 0; i < nRing; i++) {
    const r = [48, 98, 150][(rnd() ** 0.6 * 3) | 0] + (rnd() - 0.5) * 1.6,
      a = rnd() * TAU;
    w.put(tilt([Math.cos(a) * r, 2, Math.sin(a) * r]), 0.85, 1);
  }
  while (w.left() > 0) {
    const x = (rnd() * 2 - 1) * 178,
      z = river(x) + (rnd() - 0.5) * 24;
    if (Math.hypot(x, z) > 184) continue;
    w.put(tilt([x, -1, z]), 0.2 + 0.5 * Math.max(0, Math.sin(x * 0.5 + z)));
  }
  return w.done();
}

/* -------------------------- FinX: a rupee coin over a row of milestones */

function coin(count: number, { data: px, width: S }: Pixels): Shape {
  const w = writer(count);
  const R = 122,
    half = 13,
    lift = 38;
  const glyph = (x: number, y: number) => {
    const col = Math.floor((0.5 + (x / R) * 0.5) * (S - 1)),
      row = Math.floor((0.5 - (y / R) * 0.5) * (S - 1));
    return px[(row * S + col) * 4 + 3] > 120;
  };
  const place = (p: V): V => {
    const q = rotY(rotX(p, -0.1), -0.5);
    return [q[0], q[1] + lift, q[2]];
  };
  const nFace = count * 0.62,
    nEdge = count * 0.16;
  for (let i = 0; i < nFace; i++) {
    const r = Math.sqrt(rnd()) * R,
      a = rnd() * TAU,
      x = Math.cos(a) * r,
      y = Math.sin(a) * r,
      front = rnd() < 0.72,
      mark = glyph(x, y),
      rim = r > R - 10;
    const z = half + (mark ? 5 : rim ? 4 : 0);
    // Light falls across the face from the upper left.
    const sweep = 0.24 + 0.24 * clamp01(0.5 + (y - x) / (R * 2.2));
    w.put(
      place(front ? [x, y, z] : [-x, y, -z]),
      mark ? (front ? 0.86 : 0.4) : rim ? 0.8 : r > R - 13 ? 0.08 : sweep,
      mark && front ? 1 : 0,
    );
  }
  for (let i = 0; i < nEdge; i++) {
    const a = rnd() * TAU,
      ridge = Math.sin(a * 90) > 0,
      r = R + (ridge ? 1.4 : 0),
      n: V = [Math.cos(a), Math.sin(a), 0];
    w.put(
      place([n[0] * r, n[1] * r, (rnd() * 2 - 1) * half]),
      shade(n, 0.12, 0) * (ridge ? 1.15 : 0.5),
    );
  }
  // Four milestones on a line: three paid, one still open.
  const y0 = -142;
  while (w.left() > 0) {
    const pick = rnd();
    if (pick < 0.16) {
      const x = -132 + rnd() * 246,
        a = rnd() * TAU;
      w.put([x, y0 + Math.cos(a) * 1.6, Math.sin(a) * 1.6], x < 44 ? 0.8 : 0.3);
      continue;
    }
    const k = (rnd() * 4) | 0,
      cx = -132 + k * 88;
    if (k < 3) {
      const phi = Math.acos(2 * rnd() - 1),
        th = rnd() * TAU,
        n: V = [
          Math.sin(phi) * Math.cos(th),
          Math.cos(phi),
          Math.sin(phi) * Math.sin(th),
        ];
      w.put([cx + n[0] * 17, y0 + n[1] * 17, n[2] * 17], shade(n, 0.2));
    } else {
      const a = rnd() * TAU,
        b = rnd() * TAU,
        r = 16 + Math.cos(b) * 2.4;
      w.put(
        [cx + Math.cos(a) * r, y0 + Math.sin(a) * r, Math.sin(b) * 2.4],
        0.6 + 0.35 * Math.cos(b),
        1,
      );
    }
  }
  return w.done();
}

/* ------------------------------------------------ RXEN: an open capsule */

function capsule(count: number): Shape {
  const w = writer(count);
  const R = 60,
    L = 74,
    turn = (p: V): V => rotZ(rotX(p, 0.18), -0.62);
  const surface = (r: number): { p: V; n: V } => {
    // Straight wall and domed end, chosen by area.
    if (rnd() < L / (L + r)) {
      const a = rnd() * TAU,
        n: V = [Math.cos(a), 0, Math.sin(a)];
      return { p: [n[0] * r, rnd() * L, n[2] * r], n };
    }
    const c = rnd(),
      s = Math.sqrt(1 - c * c),
      a = rnd() * TAU,
      n: V = [s * Math.cos(a), c, s * Math.sin(a)];
    return { p: [n[0] * r, L + n[1] * r, n[2] * r], n };
  };
  const beads: V[] = [];
  for (let tries = 0; beads.length < 74 && tries < 9000; tries++) {
    const a = rnd() * TAU,
      r = Math.sqrt(rnd()) * (R - 15),
      y = -8 - rnd() * (L + R - 34),
      over = Math.max(0, -y - L);
    if (Math.hypot(r, over) > R - 13) continue;
    const p: V = [Math.cos(a) * r, y, Math.sin(a) * r];
    if (beads.every((b) => Math.hypot(b[0] - p[0], b[1] - p[1], b[2] - p[2]) > 17))
      beads.push(p);
  }
  const nCap = count * 0.46,
    nBeads = count * 0.34;
  const lit = (p: V, n: V, gain: number, accent: number) =>
    w.put(turn(p), shade(turn(n), 0.17, 0.45) * gain, accent);
  for (let i = 0; i < nCap; i++) {
    const { p, n } = surface(R + 3);
    lit(p, n, p[1] < 5 ? 1.35 : 1, 1);
  }
  for (let i = 0; i < nBeads; i++) {
    const b = beads[(rnd() * beads.length) | 0],
      phi = Math.acos(2 * rnd() - 1),
      th = rnd() * TAU,
      n: V = [
        Math.sin(phi) * Math.cos(th),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(th),
      ];
    lit([b[0] + n[0] * 8.4, b[1] + n[1] * 8.4, b[2] + n[2] * 8.4], n, 1.1, 0);
  }
  // The clear half is only a thin shell, brightest where it curves away.
  while (w.left() > 0) {
    const { p, n } = surface(R),
      q: V = [p[0], -p[1], p[2]],
      m: V = [n[0], -n[1], n[2]],
      edge = 1 - Math.abs(turn(m)[2]);
    if (rnd() > 0.1 + edge ** 2) continue;
    w.put(turn(q), 0.12 + 0.6 * edge ** 3);
  }
  return w.done();
}

/* ---------- Entity Resolution: three lists, with the same record in each */

function records(count: number): Shape {
  const w = writer(count);
  const cols = [-124, 0, 124],
    rows = 13,
    gap = 24,
    half = 40;
  const y = (r: number) => ((rows - 1) / 2 - r) * gap;
  const z = (c: number) => [-14, 20, -14][c];
  const links = [
    [1, 3, 2],
    [5, 4, 7],
    [8, 10, 9],
    [11, 8, 11],
  ];
  const matched = (c: number, r: number) => links.some((l) => l[c] === r);
  while (w.left() > count * 0.2) {
    const c = (rnd() * 3) | 0,
      r = (rnd() * rows) | 0,
      on = matched(c, r),
      // Each record is a name and a shorter address, like a line of text.
      long = 0.5 + (((r * 7 + c * 5) % 6) / 6) * 0.5,
      name = rnd() < 0.6;
    const u = rnd(),
      x = name ? -half + u * long * half * 1.25 : half - u * 18;
    if (!on && rnd() < 0.42) continue;
    w.put(
      [
        cols[c] + x,
        y(r) + (rnd() - 0.5) * 9,
        z(c) + (rnd() - 0.5) * (on ? 9 : 4) + (on ? 10 : 0),
      ],
      on ? 0.88 : 0.34 + 0.16 * (1 - r / rows),
      on ? 1 : 0,
    );
  }
  while (w.left() > 0) {
    const l = links[(rnd() * links.length) | 0],
      c = rnd() < 0.5 ? 0 : 1,
      t = rnd(),
      e = t * t * (3 - 2 * t),
      x0 = cols[c] + half + 4,
      x1 = cols[c + 1] - half - 4;
    w.put(
      [
        x0 + (x1 - x0) * t + (rnd() - 0.5) * 1.4,
        y(l[c]) + (y(l[c + 1]) - y(l[c])) * e + (rnd() - 0.5) * 2.2,
        z(c) + (z(c + 1) - z(c)) * e + 10 + (rnd() - 0.5) * 2.2,
      ],
      0.75,
      1,
    );
  }
  return w.done();
}

/* ------------------------------------- the cloud the portrait forms from */

function dust(count: number): Shape {
  const pos = new Float32Array(count * 3),
    tone = new Uint8Array(count * 2);
  for (let i = 0; i < count; i++) {
    const a = rnd() * TAU,
      r = 150 + rnd() ** 0.7 * 330;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = Math.sin(a) * r;
    pos[i * 3 + 2] = (rnd() - 0.5) * 420;
    tone[i * 2] = 40 + rnd() * 60;
  }
  return { pos, tone };
}

/**
 * The shapes in the order the page shows them: dust, the portrait, then one
 * for each project that has a question.
 */
export const makers: ((o: Order) => Shape)[] = [
  (o) => dust(o.count),
  (o) => portrait(o.count, o.face),
  (o) => paddy(o.count),
  (o) => city(o.count),
  (o) => coin(o.count, o.rupee),
  (o) => capsule(o.count),
  (o) => records(o.count),
];
