"use client";
import { useState, useEffect, useRef } from "react";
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
  Heart,
  Workflow,
  Recycle,
  Headset,
  Aperture,
  Terminal,
  LockKeyhole,
  Globe,
} from "lucide-react";
import { github, linkedin, email, projects, skills, timeline } from "./data";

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
  return (
    <div className="accordion">
      {skills.map(([name, ...items], i) => {
        const Icon = [CodeXml, Server, Database, BrainCircuit, Cloud][i];
        return (
          <details key={name} open={i === 0}>
            <summary>
              <Icon />
              {name}
              <Plus className="ml-auto" />
            </summary>
            <Tags tags={items} />
          </details>
        );
      })}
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
function Cover({ index }: { index: number }) {
  const Icon = [Workflow, Heart, Recycle, Headset, Aperture, Terminal][
    index - 4
  ];
  return (
    <div className="emblem" aria-hidden="true">
      {Array.from({ length: 8 }, (_, n) => (
        <div
          key={n}
          style={{
            transform:
              "translateY(" + -n * 4 + "px) rotateX(55deg) rotateZ(-45deg)",
          }}
        />
      ))}
      <Icon />
    </div>
  );
}
function Work() {
  const [filter, choose] = useState("All");

  const dialog = useRef<HTMLDialogElement>(null),
    [id, set] = useState(0),
    p = projects[id];
  return (
    <div>
      <div className="filters" role="group" aria-label="Project category">
        {["All", "AI", "Web", "Mobile", "Developer tools"].map((k) => (
          <button key={k} aria-pressed={k === filter} onClick={() => choose(k)}>
            {k}{" "}
            <small>
              {projects.filter((p) => k === "All" || p.kind === k).length}
            </small>
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, i) =>
          filter !== "All" && project.kind !== filter ? null : (
            <article
              key={project.name}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const card = e.currentTarget,
                  r = card.getBoundingClientRect();
                card.style.setProperty(
                  "--tilt",
                  "rotateX(" +
                    (0.5 - (e.clientY - r.top) / r.height) * 9 +
                    "deg) rotateY(" +
                    ((e.clientX - r.left) / r.width - 0.5) * 12 +
                    "deg)",
                );
              }}
              onPointerLeave={(e) =>
                e.currentTarget.style.removeProperty("--tilt")
              }
            >
              <button
                className="block w-full text-left group"
                onClick={() => {
                  set(i);
                  dialog.current?.showModal();
                }}
              >
                <div className={"art art" + i}>
                  {project.shot ? (
                    <img
                      loading="lazy"
                      src={project.shot}
                      alt={project.name + " application screenshot"}
                    />
                  ) : (
                    <Cover index={i} />
                  )}
                  <span>View project</span>
                </div>
                <div className="flex justify-between items-center mt-5">
                  <h3>{project.name}</h3>
                  <Plus />
                </div>
              </button>
              <p>{project.category}</p>
              <Tags tags={project.stack.slice(0, 3)} />
              <Links project={project} />
            </article>
          ),
        )}
      </div>
      <dialog
        ref={dialog}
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
  if (!counts.some(Boolean)) return null;
  return (
    <div className="activity">
      GitHub activity · last 28 days (UTC)
      <div
        role="img"
        aria-label={days
          .map((d, i) => d + " " + counts[i] + " events")
          .join(", ")}
      >
        {days.map((d, i) => (
          <i
            key={d}
            title={d + " · " + counts[i] + " events"}
            style={{ height: (counts[i] / Math.max(...counts)) * 100 + "%" }}
          />
        ))}
      </div>
      Based on the latest {events.length} public events returned by GitHub.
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
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {profiles.map(([n, u, label], i) => (
        <a
          className="profile"
          key={n}
          href={u}
          target="_blank"
          rel="noreferrer"
        >
          <Brand name={n} />
          <strong>{n}</strong>
          <span>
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
  return (
    <section id="contact" className="wrap grid lg:grid-cols-2 gap-12">
      <div>
        <h2>
          Have an Idea?
          <br />
          <em>Let's Build Something Great.</em>
        </h2>
        <p>
          I'm open to internships in full-stack development and AI, and
          collaborations with early-stage teams.
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          <a href={"mailto:" + email}>{email}</a>
          <button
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
            {copied ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
        <div className="links">
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
        </div>
      </div>
      <form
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
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            maxLength={80}
            required
            pattern=".*\S.*"
          />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows={4} required maxLength={1000} />
        </label>
        <button className="btn primary">
          <Mail size={18} />
          Open email draft
        </button>
        <small role="status">
          {ready
            ? "Send the draft from your email app. If it didn’t open, use the email address shown here."
            : "Review and send in your email app."}
        </small>
      </form>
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
          [
            "experience",
            "Experience & activities",
            <div key="time">
              {timeline.map(([title, org, date, desc]) => (
                <div key={title} className="entry">
                  <span>{date}</span>
                  <h3>{title}</h3>
                  <strong>{org}</strong>
                  <p>{desc}</p>
                </div>
              ))}
            </div>,
          ],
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
              (id === "projects" || id === "profiles" ? "wide" : "")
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
