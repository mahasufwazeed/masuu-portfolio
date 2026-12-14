"use client";
import { useState, useEffect, useRef } from "react";
import Preview from "./Preview";
import Circuit from "./Circuit";
import Sculpture from "./Sculpture";
import { motion, MotionConfig } from "framer-motion";
import {
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  Download,
  Layers,
  MapPin,
  Mouse,
  CodeXml,
  Server,
  Database,
  BrainCircuit,
  Cloud,
  Plus,
  GraduationCap,
  Copy,
  Check,
  LockKeyhole,
  ZoomIn,
  ZoomOut,
  Globe,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { github, linkedin, email, projects, skills } from "./data";

const profiles = [
  ["GitHub", github, "@mahasufwazeed"],
  ["LinkedIn", linkedin, "Mohamed Mahasuf Wazeed"],
  ["LeetCode", "https://leetcode.com/u/mahasuf/", "@mahasuf"],
];
const nav = ["Home", "About", "Skills", "Projects", "Experience"];
function Brand({ name }: { name: string }) {
  return name === "LeetCode" ? (
    <CodeXml />
  ) : (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        d={
          name === "LinkedIn"
            ? "M2 1h20q1 0 1 1v20q0 1-1 1H2q-1 0-1-1V2q0-1 1-1M5.8 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8M4.2 9v11h3.3V9zm5.5 0v11H13v-6c0-3.2 4-3.4 4 0v6h3.3v-6.8c0-5.1-5.1-5.3-7.3-2.9V9z"
            : "M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.4 3.3 1.2a11.9 11.9 0 0 1 6 0C17.5 4.8 18.5 5.2 18.5 5.2c.7 1.6.3 2.8.2 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.5 5.8.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6"
        }
        fillRule="evenodd"
      />
    </svg>
  );
}
function Header() {
  const [open, set] = useState(false),
    [active, select] = useState("Home");
  useEffect(() => {
    const update = () =>
      select(
        [...nav, "Contact"]
          .reverse()
          .find(
            (x) =>
              (document.getElementById(x.toLowerCase())?.getBoundingClientRect()
                .top ?? Infinity) <
              innerHeight * 0.4,
          ) || "Home",
      );
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
      <div className="wrap flex items-center justify-between">
        <a aria-label="Home" href="#home" onClick={() => set(false)}>
          <svg width="66" height="36" viewBox="0 0 82 40" fill="none">
            <path
              stroke="currentColor"
              strokeWidth="6.2"
              strokeLinejoin="miter"
              d="M4 34 13 6H15L21 28 34 6H36L42 34H44L55 12 60 34H62L73 5"
            />
            <circle fill="#477aff" cx="77" cy="32" r="4" />
          </svg>
        </a>
        <nav className={open ? "opened" : ""}>
          {nav.map((x) => (
            <a
              key={x}
              href={"#" + x.toLowerCase()}
              aria-current={active === x ? "location" : undefined}
              onClick={() => set(false)}
            >
              {x}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            aria-label="Toggle light and dark theme"
            className="theme"
            onClick={() => {
              let l = document.documentElement.classList.toggle("light");
              try {
                localStorage.theme = l ? "light" : "dark";
              } catch {}
            }}
          >
            <Sun size={20} />
            <Moon size={20} />
          </button>
          <a className="btn small" href="#contact" onClick={() => set(false)}>
            Contact Me <Mail size={16} />
          </a>
          <button
            className="menu"
            aria-label="Navigation menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function LocalTime() {
  const [time, set] = useState("");
  useEffect(() => {
    const tick = () =>
      set(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    tick();
    let t = setInterval(tick, 10000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="flex items-center gap-2">
      <MapPin size={15} /> Chennai, India <i /> {time} IST
    </span>
  );
}
function Hero() {
  return (
    <section id="home" className="wrap">
      <Sculpture />
      <motion.div
        className="intro"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <div className="badge">
          <span />
          Open to Internship Opportunities
        </div>
        <h1>
          Building Intelligent
          <br />
          Solutions for
          <br />
          <em>Real-World Problems.</em>
        </h1>
        <h2>Mohamed Mahasuf Wazeed</h2>
        <div className="roles">
          Full-Stack Developer <b>|</b> AI &amp; ML Enthusiast <b>|</b>{" "}
          <span>Software Engineer</span>
        </div>
        <p>
          I build scalable web applications, intelligent AI-powered solutions,
          and products that solve real-world problems. Passionate about
          transforming ideas into impactful technology.
        </p>
        <div className="actions flex items-center">
          <a className="btn primary" href="#projects">
            <Layers size={18} />
            View My Work
          </a>
          <a className="btn" href="/Mohamed-Mahasuf-Wazeed.pdf" download>
            <Download size={18} />
            Download Resume
          </a>
          <div className="socials">
            {profiles.slice(0, 2).map(([n, u]) => (
              <a
                key={n}
                aria-label={n}
                href={u}
                target="_blank"
                rel="noreferrer"
              >
                <Brand name={n} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
      <div className="base">
        <a href="#about" className="flex gap-3 items-center">
          <Mouse size={19} />
          Scroll to explore
        </a>
        <LocalTime />
      </div>
    </section>
  );
}
function Skills() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const icons = [CodeXml, Server, Database, BrainCircuit, Cloud];
  const accents = ["#5385ff", "#22c55e", "#a855f7", "#f59e0b", "#06b6d4"];
  const total = skills.length;

  useEffect(() => {
    if (!auto || hovering) return;
    const t = setInterval(() => {
      setActive((a) => (a + 1) % total);
    }, 4500);
    return () => clearInterval(t);
  }, [auto, hovering, total]);

  const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((0.5 - y) * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
  };
  const resetTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      className="skillsShowcase"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="skillTabs" role="tablist" aria-label="Skill categories">
        {skills.map(([name, ...items], i) => {
          const Icon = icons[i];
          const isCurrent = i === active;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={isCurrent ? "skillTab isCurrent" : "skillTab"}
              style={{ "--accent": accents[i] } as React.CSSProperties}
              onClick={() => setActive(i)}
            >
              <Icon size={15} />
              <span>{name}</span>
              <small>{items.length}</small>
            </button>
          );
        })}
      </div>

      <div className="skillDeck">
        {skills.map(([name, ...items], i) => {
          const Icon = icons[i];
          const depth = (i - active + total) % total;
          const isFront = depth === 0;
          const visible = depth <= 3;
          return (
            <div
              key={name}
              className={isFront ? "skillCard isFront" : "skillCard"}
              aria-hidden={!isFront}
              style={
                {
                  "--accent": accents[i],
                  "--depth": depth,
                  zIndex: total - depth,
                  opacity: visible ? (isFront ? 1 : Math.max(0.25, 1 - depth * 0.25)) : 0,
                  pointerEvents: visible ? "auto" : "none",
                } as React.CSSProperties
              }
              onClick={() => {
                if (!isFront) setActive(i);
              }}
              onMouseMove={(e) => {
                if (isFront) tilt(e);
              }}
              onMouseLeave={(e) => {
                if (isFront) resetTilt(e);
              }}
            >
              <div className="skillCardHead">
                <span className="skillIcon">
                  <Icon size={20} />
                </span>
                <div>
                  <h3>{name}</h3>
                  <span className="skillCount">
                    {String(items.length).padStart(2, "0")} technologies
                  </span>
                </div>
                <span className="skillIndex">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
              </div>
              <div className="skillChips">
                {items.map((item, idx) => (
                  <span
                    className="skillChip"
                    key={item}
                    style={{ "--i": idx } as React.CSSProperties}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="skillControls">
        <div className="deckNav">
          <button
            type="button"
            className="deckBtn"
            aria-label="Previous skill category"
            onClick={() => setActive((a) => (a - 1 + total) % total)}
          >
            <ChevronLeft size={17} />
          </button>
          <button
            type="button"
            className="deckBtn"
            aria-label={auto ? "Pause skill slideshow" : "Play skill slideshow"}
            onClick={() => setAuto((v) => !v)}
          >
            {auto ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            type="button"
            className="deckBtn"
            aria-label="Next skill category"
            onClick={() => setActive((a) => (a + 1) % total)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
        <div className="deckDots" aria-hidden="true">
          {skills.map(([name], i) => (
            <button
              key={name}
              type="button"
              tabIndex={-1}
              className={i === active ? "deckDot isActive" : "deckDot"}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <span className="tag" key={t}>
          {t}
        </span>
      ))}
    </div>
  );
}
function Work() {
  const [zoom, setZoom] = useState(false);
  const [filter, choose] = useState("All");
  const [slide, setSlide] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const dragX = useRef<number | null>(null);

  const dialog = useRef<HTMLDialogElement>(null),
    [id, set] = useState(0),
    p = projects[id];

  const items = projects
    .map((project, origIndex) => ({ project, origIndex }))
    .filter(({ project }) => filter === "All" || project.kind === filter);
  const total = items.length;
  const active = total ? ((slide % total) + total) % total : 0;

  const step = (delta: number) => {
    if (total <= 1) return;
    setSlide((s) => (s + delta + total) % total);
  };

  useEffect(() => {
    if (!auto || hovering || total <= 1) return;
    const t = setInterval(() => {
      if (!dialog.current?.open) setSlide((s) => (s + 1) % total);
    }, 5000);
    return () => clearInterval(t);
  }, [auto, hovering, total]);

  const relativeOffset = (idx: number) => {
    let diff = idx - active;
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    return diff;
  };

  return (
    <div>
      <div className="filters" role="group" aria-label="Project category">
        {["All", "AI", "Web", "Mobile", "Developer tools"].map((k) => (
          <button
            key={k}
            aria-pressed={k === filter}
            onClick={() => {
              choose(k);
              setSlide(0);
            }}
          >
            {k}{" "}
            <small>
              {projects.filter((p) => k === "All" || p.kind === k).length}
            </small>
          </button>
        ))}
      </div>

      <div
        className="projectStage"
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects 3D slideshow"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("a, button")) return;
          dragX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragX.current === null) return;
          const dx = e.clientX - dragX.current;
          dragX.current = null;
          if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
        }}
      >
        <div className="stageGlow" aria-hidden="true" />
        <div className="stageTrack">
          {items.map(({ project, origIndex }, idx) => {
            const offset = relativeOffset(idx);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = abs <= 2;
            return (
              <article
                key={project.name}
                className={isCenter ? "slideCard isCenter" : "slideCard"}
                data-offset={offset}
                aria-hidden={!isCenter}
                style={
                  {
                    "--offset": offset,
                    "--abs": abs,
                    zIndex: 10 - abs,
                    opacity: visible ? (isCenter ? 1 : abs === 1 ? 0.68 : 0.28) : 0,
                    pointerEvents: visible ? "auto" : "none",
                  } as React.CSSProperties
                }
                onClick={(e) => {
                  if (!isCenter) {
                    e.preventDefault();
                    setSlide(idx);
                  }
                }}
                onPointerMove={(e) => {
                  if (!isCenter || e.pointerType !== "mouse") return;
                  const card = e.currentTarget,
                    r = card.getBoundingClientRect();
                  card.style.setProperty(
                    "--tilt",
                    "rotateX(" +
                      (0.5 - (e.clientY - r.top) / r.height) * 8 +
                      "deg) rotateY(" +
                      ((e.clientX - r.left) / r.width - 0.5) * 10 +
                      "deg)",
                  );
                }}
                onPointerLeave={(e) =>
                  e.currentTarget.style.removeProperty("--tilt")
                }
              >
                <button
                  className="block w-full text-left group"
                  tabIndex={isCenter ? 0 : -1}
                  onClick={(e) => {
                    if (!isCenter) {
                      e.stopPropagation();
                      setSlide(idx);
                      return;
                    }
                    set(origIndex);
                    dialog.current?.showModal();
                    dialog.current?.scrollTo(0, 0);
                  }}
                >
                  <Preview index={origIndex} />
                  <div className="flex justify-between items-center mt-5">
                    <h3>{project.name}</h3>
                    <Plus />
                  </div>
                </button>
                <p>{project.category}</p>
                <Tags tags={project.stack.slice(0, 3)} />
                <Links project={project} />
              </article>
            );
          })}
        </div>
      </div>

      {total > 1 && (
        <div className="stageDeck">
          <div className="deckNav">
            <button
              type="button"
              className="deckBtn"
              aria-label="Previous project"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="deckBtn"
              aria-label={auto ? "Pause slideshow" : "Play slideshow"}
              onClick={() => setAuto((v) => !v)}
            >
              {auto ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <button
              type="button"
              className="deckBtn"
              aria-label="Next project"
              onClick={() => step(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="deckDots" role="tablist" aria-label="Select project">
            {items.map(({ project }, idx) => (
              <button
                key={project.name}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Show ${project.name}`}
                className={idx === active ? "deckDot isActive" : "deckDot"}
                onClick={() => setSlide(idx)}
              />
            ))}
          </div>
          <span className="deckCount">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
      )}

      <dialog
        ref={dialog}
        onClose={() => setZoom(false)}
        aria-labelledby="project"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="inside">
          <button
            aria-label="Close project"
            className="float-right"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h3 id="project">{p.name}</h3>
          <div className="zoomTools">
            <button aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
              {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
              {zoom ? "Fit preview" : "Zoom in"}
            </button>
            {zoom && <span>Scroll to explore</span>}
          </div>
          <div
            key={id}
            className={zoom ? "previewPane zoomed" : "previewPane"}
            tabIndex={zoom ? 0 : undefined}
            aria-label={p.name + " preview"}
            role="region"
          >
            <Preview index={id} large />
          </div>
          <p>{p.problem}</p>
          <p>{p.solution}</p>
          <Tags tags={p.stack} />
          <Links project={p} />
        </div>
      </dialog>
    </div>
  );
}
function Links({ project: p }: { project: (typeof projects)[number] }) {
  return (
    <div className="links">
      {p.demo ? (
        <a href={p.demo} target="_blank" rel="noreferrer">
          <Globe size={17} />
          {p.name === "RXEN" ? "www.rxen.in" : "Live demo"}
        </a>
      ) : (
        <a
          href="#contact"
          onClick={() =>
            document.querySelector<HTMLDialogElement>("dialog[open]")?.close()
          }
        >
          Request demo
        </a>
      )}
      {p.privateRepo && (
        <span className="flex items-center gap-2">
          <LockKeyhole size={15} />
          Private repository
        </span>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer">
          <Brand name="GitHub" />
          Repository
        </a>
      )}
    </div>
  );
}
function Activity() {
  const [events, set] = useState<string[]>([]);
  useEffect(() => {
    fetch(
      "https://api.github.com/users/mahasufwazeed/events/public?per_page=100",
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d))
          set(d.map((e) => e.created_at?.slice(0, 10)).filter(Boolean));
      })
      .catch(() => {});
  }, []);
  const days = Array.from({ length: 28 }, (_, i) =>
    new Date(Date.now() - (27 - i) * 86400000).toISOString().slice(0, 10),
  );
  const counts = days.map(
    (day) => events.filter((date) => date === day).length,
  );
  const peak = Math.max(...counts);
  if (!counts.some(Boolean)) return null;
  return (
    <div className="activity">
      <div className="activityHead">
        <span>GitHub activity · last 28 days (UTC)</span>
        <span className="activityBadge">{events.length} events</span>
      </div>
      <div
        className="activityBars"
        role="img"
        aria-label={days
          .map((d, i) => d + " " + counts[i] + " events")
          .join(", ")}
      >
        {days.map((d, i) => (
          <i
            key={d}
            data-active={counts[i] > 0 ? "1" : "0"}
            title={d + " · " + counts[i] + " events"}
            style={{ height: (counts[i] / peak) * 100 + "%" }}
          >
            <em aria-hidden="true">
              {d.slice(5)} · {counts[i]}
            </em>
          </i>
        ))}
      </div>
      <p className="activityNote">
        Based on the latest {events.length} public events returned by GitHub.
      </p>
    </div>
  );
}
function Profiles() {
  const [stats, set] = useState<{
    public_repos: number;
    followers: number;
  } | null>(null);
  useEffect(() => {
    fetch("https://api.github.com/users/mahasufwazeed")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.login === "mahasufwazeed" && Number.isInteger(d.public_repos))
          set(d);
      })
      .catch(() => {});
  }, []);
  const accents = ["#5385ff", "#388bff", "#f59e0b"];
  const tilt = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((0.5 - y) * 14).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 14).toFixed(2)}deg`);
  };
  const resetTilt = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };
  return (
    <div className="profilesGrid grid md:grid-cols-3 gap-4">
      {profiles.map(([n, u, label], i) => (
        <a
          className="profile"
          key={n}
          href={u}
          target="_blank"
          rel="noreferrer"
          style={{ "--accent": accents[i] } as React.CSSProperties}
          onMouseMove={tilt}
          onMouseLeave={resetTilt}
        >
          <div className="profileHead">
            <span className="profileIcon">
              <Brand name={n} />
            </span>
            <ArrowUpRight
              className="profileArrow"
              size={18}
              aria-hidden="true"
            />
          </div>
          <strong>{n}</strong>
          <span className="profileMeta">
            {i === 0 && stats
              ? stats.public_repos +
                " public repos · " +
                stats.followers +
                " followers"
              : label}
          </span>
        </a>
      ))}
    </div>
  );
}
function Contact() {
  const [ready, set] = useState(false),
    [copied, copy] = useState(false);

  const tilt = (e: React.MouseEvent<HTMLFormElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((0.5 - y) * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
  };
  const resetTilt = (e: React.MouseEvent<HTMLFormElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section id="contact" className="wrap contactSection grid lg:grid-cols-2 gap-12 items-center">
      <div className="contactInfo">
        <span className="contactBadge">
          <i aria-hidden="true" />
          Open to internships &amp; collaborations
        </span>
        <h2>
          Have an Idea?
          <br />
          <em>Let's Build Something Great.</em>
        </h2>
        <p>
          I'm open to internships in full-stack development and AI, and
          collaborations with early-stage teams.
        </p>
        <div className="contactEmailCard">
          <span className="contactEmailIcon" aria-hidden="true">
            <Mail size={18} />
          </span>
          <a href={"mailto:" + email}>{email}</a>
          <button
            type="button"
            className={copied ? "copyBtn isCopied" : "copyBtn"}
            aria-label="Copy email address"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(email);
                copy(true);
                setTimeout(() => copy(false), 2000);
              } catch {
                prompt("Copy email address", email);
              }
            }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
        <div className="contactSocials">
          <a href={github} target="_blank" rel="noreferrer" className="socialPill">
            <Brand name="GitHub" />
            <span>GitHub</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" className="socialPill">
            <Brand name="LinkedIn" />
            <span>LinkedIn</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="contactFormWrap">
        <form
          className="contactFormCard"
          onMouseMove={tilt}
          onMouseLeave={resetTilt}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const subject = encodeURIComponent(
              "Portfolio inquiry from " + data.get("name"),
            );
            const body = encodeURIComponent(
              data.get("message") +
                "\n\n" +
                data.get("name") +
                "\n" +
                data.get("email"),
            );
            location.href =
              "mailto:" + email + "?subject=" + subject + "&body=" + body;
            set(true);
          }}
        >
          <div className="contactFormHead">
            <span>Start a conversation</span>
            <span className="contactFormPill">Direct mailto</span>
          </div>
          <label>
            Your name
            <input
              name="name"
              placeholder="Mohamed / Alex"
              autoComplete="name"
              maxLength={80}
              required
              pattern=".*\S.*"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={4}
              placeholder="Tell me about your idea, role, or project..."
              required
              maxLength={1000}
            />
          </label>
          <button className="btn primary contactSubmit">
            <Mail size={18} />
            Open email draft
          </button>
          <small role="status">
            {ready
              ? "Send the draft from your email app. If it didn’t open, use the email address shown here."
              : "Review and send in your email app."}
          </small>
        </form>
      </div>
    </section>
  );
}
export default function Page() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        {[
          [
            "about",
            "About me",
            <div key="about">
              <p>
                I’m Mohamed, a third-year B.Tech student in Artificial
                Intelligence and Data Science at VISTAS, Chennai. I like to
                start with a practical question. How can a farmer plan a crop
                cycle, or a vendor know when a payment is due?
              </p>
              <p>
                I build interfaces, backend APIs and machine learning prototypes
                around those questions. Alongside product development, I’m
                practicing data structures and algorithms and learning how cloud
                infrastructure keeps applications running.
              </p>
              <div className="education">
                <GraduationCap />
                <div>
                  <strong>
                    B.Tech · Artificial Intelligence and Data Science
                  </strong>
                  <p>
                    Vels Institute of Science, Technology &amp; Advanced Studies
                    (VISTAS), Chennai
                  </p>
                  Expected May 2028
                </div>
              </div>
            </div>,
          ],
          ["skills", "Technical skills", <Skills key="skills" />],
          ["projects", "Featured projects", <Work key="work" />],
          ["experience", "Experience & activities", <Circuit key="time" />],
          [
            "profiles",
            "Coding & social profiles",
            <div key="profiles">
              <Profiles />
              <Activity />
            </div>,
          ],
        ].map(([id, title, content]) => (
          <motion.section
            key={String(id)}
            id={String(id)}
            className={
              "wrap section " +
              (id === "projects" || id === "profiles" || id === "experience"
                ? "wide"
                : "")
            }
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {id === "about" ? (
              <div className="bioPhoto">
                <h2>{title}</h2>
                <img
                  src="/profile.jpg"
                  alt="Mohamed Mahasuf Wazeed"
                  width="400"
                  height="400"
                  loading="lazy"
                />
              </div>
            ) : (
              <h2>{title}</h2>
            )}
            {content}
          </motion.section>
        ))}
        <Contact />
      </main>
      <footer className="wrap flex justify-between">
        <span>© 2026 Mohamed Mahasuf Wazeed</span>
        <a href="#home">Back to top</a>
      </footer>
    </MotionConfig>
  );
}
