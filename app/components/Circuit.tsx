"use client";
import { useEffect, useRef, useState } from "react";
import { stops } from "../data";
import Car from "./Car";

const nodes = [
  [172, 392],
  [143, 202],
  [343, 92],
  [631, 128],
  [558, 392],
  [372, 392],
];
const pieces = [
  "C 35 392 32 284 143 202",
  "C 205 156 269 92 343 92",
  "C 432 92 410 225 490 225 C 548 225 568 128 631 128",
  "C 724 128 763 215 693 276 C 644 319 612 297 594 345 Q 579 392 558 392",
  "L 372 392",
  "L 172 392",
];
const route = "M172 392 " + pieces.join(" ");

/**
 * The track stays in view while the entries scroll, and the car drives to
 * whichever entry is being read. Every entry is always readable.
 */
export default function Circuit() {
  const root = useRef<HTMLDivElement>(null),
    track = useRef<SVGPathElement>(null),
    car = useRef<SVGGElement>(null),
    trail = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current!,
      length = el.getTotalLength(),
      entries = [...root.current!.querySelectorAll<HTMLElement>(".stop")],
      still = matchMedia("(prefers-reduced-motion: reduce)");
    const marks = [0];
    root
      .current!.querySelectorAll<SVGPathElement>(".leg")
      .forEach((p) => marks.push(marks.at(-1)! + p.getTotalLength()));
    let at = 0,
      frame = 0,
      last = 0,
      seen = false;

    /** Position in the list: 0 at the first entry, 5 at the last. */
    function wanted() {
      const line = innerHeight * (innerWidth <= 900 ? 0.72 : 0.5);
      const mid = entries.map((e) => {
        const r = e.getBoundingClientRect();
        return r.top + Math.min(r.height / 2, 120);
      });
      if (mid[0] >= line) return 0;
      for (let i = 1; i < mid.length; i++)
        if (mid[i] > line)
          return i - 1 + (line - mid[i - 1]) / (mid[i] - mid[i - 1]);
      return mid.length - 1;
    }
    function paint() {
      const i = Math.min(Math.floor(at), marks.length - 2),
        d = marks[i] + (marks[i + 1] - marks[i]) * (at - i);
      const point = (x: number) => el.getPointAtLength((x + length) % length);
      const p = point(d),
        a = point(d - 1),
        b = point(d + 1);
      car.current?.setAttribute(
        "transform",
        `translate(${p.x} ${p.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI})`,
      );
      trail.current?.setAttribute("stroke-dasharray", d + " " + (length + 1));
    }
    function tick(now: number) {
      frame = 0;
      const dt = last ? Math.min(60, now - last) : 16,
        goal = wanted(),
        // Linger at each stop, then hurry to the next one.
        whole = Math.floor(goal),
        part = goal - whole,
        eased = whole + part * part * part * (part * (part * 6 - 15) + 10);
      last = now;
      at = still.matches
        ? Math.round(goal)
        : at + (eased - at) * (1 - Math.exp(-dt / 170));
      setActive(Math.round(goal));
      paint();
      if (seen && Math.abs(eased - at) > 0.0008 && !still.matches) wake();
      else last = 0;
    }
    function wake() {
      if (!frame && seen) frame = requestAnimationFrame(tick);
    }
    paint();
    const sight = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      wake();
    });
    sight.observe(root.current!);
    addEventListener("scroll", wake, { passive: true });
    return () => {
      sight.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", wake);
    };
  }, []);

  return (
    <div ref={root} className="career">
      <div className="trackPanel">
        <svg viewBox="0 0 800 500" aria-hidden="true" className="circuit">
          <defs>
            <pattern id="checker" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#fff" />
              <path d="M0 0h6v6H0zM6 6h6v6H6z" fill="#090e1a" />
            </pattern>
            <linearGradient id="asphalt" x2="0" y2="1">
              <stop stopColor="#303b52" />
              <stop offset="1" stopColor="#172033" />
            </linearGradient>
          </defs>
          <g fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={route} className="verge" strokeWidth="60" />
            {pieces.map((d, i) => (
              <path
                key={i}
                className="leg"
                d={"M" + nodes[i].join(" ") + " " + d}
                strokeWidth="0"
              />
            ))}
            <path d={route} stroke="#edf4ff" strokeWidth="46" />
            <path
              d={route}
              stroke="#e64950"
              strokeWidth="46"
              strokeLinecap="butt"
              strokeDasharray="12 12"
            />
            <path d={route} stroke="url(#asphalt)" strokeWidth="38" ref={track} />
            <path d={route} stroke="#7b8ba3" strokeWidth="1.8" strokeDasharray="8 10" />
            <path d={route} ref={trail} className="trail" strokeWidth="4" />
          </g>
          <path fill="url(#checker)" d="M217 373h24v38h-24z" />
          {nodes.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`} className={i <= active ? "node passed" : "node"}>
              <circle r="13" />
              <circle r="5" />
            </g>
          ))}
          <g ref={car}>
            <Car />
          </g>
        </svg>
        {nodes.map(([x, y], i) => (
          <a
            className={"checkpoint cp" + i}
            key={i}
            href={"#stop-" + i}
            style={{ left: x / 8 + "%", top: y / 5 + "%" }}
            aria-current={i === active ? "true" : undefined}
            aria-label={"Go to " + stops[i].org}
          >
            <span>{stops[i].short}</span>
          </a>
        ))}
      </div>
      <ol className="stops">
        {stops.map((s, i) => (
          <li key={s.org} id={"stop-" + i} className={i === active ? "stop isCurrent" : "stop"}>
            <span className="date">{s.date}</span>
            <h3>{s.role}</h3>
            <strong>{s.org}</strong>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
