"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward, Flag } from "lucide-react";
import { timeline } from "./data";
import "./circuit.css";

const stops = [...timeline].reverse();
const nodes = [
  [172, 392],
  [143, 202],
  [343, 92],
  [631, 128],
  [558, 392],
];
const pieces = [
  "C 35 392 32 284 143 202",
  "C 205 156 269 92 343 92",
  "C 432 92 410 225 490 225 C 548 225 568 128 631 128",
  "C 724 128 763 215 693 276 C 644 319 612 297 594 345 Q 579 392 558 392",
  "L 172 392",
];
const route = "M172 392 " + pieces.join(" ");
const number = (i: number) => String(i + 1).padStart(2, "0");

function Car() {
  return (
    <g transform="scale(1.08)" className="racer">
      <path fill="#ff472c" opacity=".5" d="M-34 -4 L-94 0 -34 4Z" />
      <path
        d="M-22 -16L-7 0L-22 16M18 -16L8 0L18 16M20 -14V14M-22 -14V14"
        stroke="#050811"
        strokeWidth="3.8"
        fill="none"
      />
      {[-1, 1].map((side) => (
        <g key={side} transform={"scale(1 " + side + ")"}>
          {[-22, 19].map((x) => (
            <g key={x}>
              <rect
                x={x - 8}
                y="11"
                width="16"
                height="10"
                rx="2.8"
                stroke="#74849d"
                fill="#080b10"
              />
              <path
                d={"M" + (x - 6) + " 13h12m-12 6h12"}
                stroke="#353e49"
                strokeWidth="1.4"
              />
            </g>
          ))}
          <path d="M-28 6L-10 12H5L14 5 29 3V0H-28Z" fill="#b01220" />
          <path d="M-23 6L-5 10H6L12 5 27 3V0H-25Z" fill="#ff463d" />
          <path d="M-19 5L-5 8H5L9 6H-5Z" fill="white" />
          <path d="M27 0L26 17H34L36 0Z" fill="#f73531" stroke="#800c10" />
          <path d="M31 2L30 16M26 17H35" stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      <rect
        x="-34"
        y="-16"
        width="8"
        height="32"
        rx="1"
        fill="#ff312b"
        stroke="#211725"
      />
      <path stroke="white" d="M-31 -13V13M10 0H31" strokeWidth="2" />
      <path fill="#fc3429" d="M-27 0L-3 -6 15 0 -3 6Z" />
      <ellipse cx="2" rx="8" ry="5" fill="#0d1019" stroke="#ffada0" />
      <circle cx="1" r="3.6" fill="#ffcc32" />
      <path d="M3 -3V3" stroke="#253453" strokeWidth="2" />
      <rect x="-37" y="-3" width="3" height="6" fill="#ff6158" />
    </g>
  );
}

export default function Circuit() {
  const root = useRef<HTMLDivElement>(null),
    track = useRef<SVGPathElement>(null),
    car = useRef<SVGGElement>(null),
    trail = useRef<SVGPathElement>(null);
  const [active, select] = useState(0),
    [playing, setPlaying] = useState(false);
  const control = useRef({
    auto: false,
    visible: false,
    reduce: false,
    position: 0,
    target: 0,
    from: 0,
    elapsed: 0,
    duration: 0,
    rest: 0,
    manual: false,
  });
  function play(value: boolean) {
    const s = control.current;
    s.auto = value;
    setPlaying(value);
  }
  function move(index: number, manual = true, back = false) {
    const s = control.current;
    if (manual) play(false);
    const n = stops.length;
    let to = Math.floor(s.position / n) * n + index;
    if (back && to > s.position) to -= n;
    else if (!back && to < s.position) to += n;
    if (manual && Math.abs(to - s.position) > n / 2) to += back ? n : -n;
    s.from = s.position;
    s.target = to;
    s.elapsed = 0;
    s.rest = 0;
    s.manual = manual;
    s.duration = s.reduce
      ? 0
      : Math.max(1, Math.abs(to - s.from) ** 0.6 * 1550);
    select(index);
  }
  useEffect(() => {
    const s = control.current,
      el = track.current!,
      length = el.getTotalLength();
    const distances = [0];
    root
      .current!.querySelectorAll<SVGPathElement>(".leg")
      .forEach((p) => distances.push(distances.at(-1)! + p.getTotalLength()));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    s.reduce = motion.matches;
    play(!s.reduce);
    function preference() {
      s.reduce = motion.matches;
      if (s.reduce) play(false);
    }
    motion.addEventListener("change", preference);
    let last = 0,
      frame = 0,
      painted = -1;
    function paint() {
      const position = ((s.position % 5) + 5) % 5,
        i = Math.floor(position);
      const distance =
        distances[i] + (distances[i + 1] - distances[i]) * (position - i);
      const sample = (d: number) => el.getPointAtLength((length + d) % length);
      const p = sample(distance),
        a = sample(distance - 1),
        b = sample(distance + 1);
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      car.current?.setAttribute(
        "transform",
        "translate(" + p.x + " " + p.y + ") rotate(" + angle + ")",
      );
      trail.current?.setAttribute(
        "stroke-dasharray",
        distance + " " + (length + 1),
      );
      painted = s.position;
    }
    function tick(now: number) {
      if (!s.visible) return;
      const dt = last ? Math.min(now - last, 80) : 0;
      last = now;
      if (s.position !== s.target && (s.auto || s.manual)) {
        s.elapsed += dt;
        const f =
          s.duration && !s.reduce ? Math.min(1, s.elapsed / s.duration) : 1;
        s.position =
          f === 1
            ? s.target
            : s.from + (s.target - s.from) * f * f * (3 - 2 * f);
      } else if (s.auto) {
        s.rest += dt;
        if (s.rest >= (s.position === 0 ? 3000 : 6200))
          move((Math.round(s.position) + 1) % 5, false);
      }
      if (painted !== s.position) paint();
      frame = requestAnimationFrame(tick);
    }
    paint();
    const observer = new IntersectionObserver(
      ([entry]) => {
        s.visible = entry.isIntersecting;
        last = 0;
        cancelAnimationFrame(frame);
        if (s.visible) frame = requestAnimationFrame(tick);
      },
      { threshold: 0.12 },
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", preference);
    };
  }, []);

  return (
    <div ref={root} className="career">
      <div className="trackPanel">
        <svg viewBox="0 0 800 500" aria-hidden="true" className="circuit">
          <defs>
            <pattern
              id="checker"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <rect width="12" height="12" fill="#fff" />
              <path d="M0 0h6v6H0zM6 6h6v6H6z" fill="#090e1a" />
            </pattern>
            <linearGradient id="asphalt" x2="0" y2="1">
              <stop stopColor="#303b52" />
              <stop offset="1" stopColor="#172033" />
            </linearGradient>
          </defs>
          <g fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={route} stroke="#03060e" strokeWidth="63" />
            <path d={route} stroke="#55647e" strokeWidth="54" />
            <path d={route} stroke="#111c32" strokeWidth="50" />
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
            <path
              d={route}
              stroke="url(#asphalt)"
              strokeWidth="38"
              ref={track}
            />
            <path
              d={route}
              stroke="#7b8ba3"
              strokeWidth="1.8"
              strokeDasharray="8 10"
            />
            <path
              d={route}
              ref={trail}
              stroke="#528dff"
              strokeWidth="4"
              className="trace"
            />
          </g>
          <path fill="url(#checker)" d="M217 373h24v38h-24z" />
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={
                "M" + (273 + i * 40) + " " + (i % 2 ? 380 : 396) + " h14v8h-14"
              }
              fill="none"
              stroke="#b6c7e5"
              opacity=".6"
            />
          ))}
          {nodes.map(([x, y], i) => (
            <g key={i} transform={"translate(" + x + " " + y + ")"}>
              <circle
                r="13"
                fill="#0a1429"
                stroke={i <= active ? "#598eff" : "#a0abc0"}
                strokeWidth="3"
              />
              <circle r="5" fill={i <= active ? "#6299ff" : "#edf4ff"} />
            </g>
          ))}
          <g ref={car}>
            <Car />
          </g>
        </svg>
        {nodes.map(([x, y], i) => (
          <button
            type="button"
            className={"checkpoint cp" + i}
            key={i}
            style={{ left: x / 8 + "%", top: y / 5 + "%" }}
            aria-pressed={i === active}
            onClick={() => move(i)}
            aria-label={"Stop " + (i + 1) + " " + stops[i][1]}
          >
            <span>
              {number(i)}{" "}
              <b>
                {["Zidio", "Ash7hub", "Unlox", "AI Club", "FinX & PART"][i]}
              </b>
            </span>
          </button>
        ))}
      </div>
      <div className="stopDetail">
        <div className="circuitTop">
          <Flag size={17} /> Pit stop {number(active)} / 05
        </div>
        <div className="stopStack" aria-live={playing ? "off" : "polite"}>
          {stops.map(([title, org, date, desc], i) => (
            <div key={title} className="stopBody" aria-hidden={i !== active}>
              <div className="stopDate">{date}</div>
              <h3>{title}</h3>
              <strong>{org}</strong>
              <p>{desc}</p>
            </div>
          ))}
        </div>
        <div className="lapControls">
          <button
            aria-label="Previous stop"
            onClick={() => move((active + 4) % 5, true, true)}
          >
            <SkipBack size={17} />
          </button>
          <button className="toggleLap" onClick={() => play(!playing)}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
            {playing ? "Pause tour" : "Play tour"}
          </button>
          <button aria-label="Next stop" onClick={() => move((active + 1) % 5)}>
            <SkipForward size={17} />
          </button>
        </div>
      </div>
      <div className="printStops">
        {stops.map(([role, name, dates, text]) => (
          <div key={role}>
            <h3>
              {role} · {name}
            </h3>
            {dates}
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
