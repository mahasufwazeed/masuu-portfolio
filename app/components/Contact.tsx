"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { bySlug } from "../data";
import { email, github, leetcode, linkedin } from "../site";
import { Brand } from "./icons";

const reasons = ["Internship", "Collaboration", "Project demo", "Something else"];

function ChennaiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    tick();
    const t = setInterval(tick, 10000);
    return () => clearInterval(t);
  }, []);
  return <>{time ? `It’s ${time} in Chennai right now.` : "I’m in Chennai, India."}</>;
}

export default function Contact() {
  const [reason, setReason] = useState(reasons[0]),
    [copied, setCopied] = useState(false),
    [opened, setOpened] = useState(false),
    [repos, setRepos] = useState<number>(),
    message = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // "Ask for a demo" links arrive with ?demo=slug.
    const read = () => {
      const p = bySlug(new URLSearchParams(location.search).get("demo") ?? "");
      if (!p || !message.current) return;
      setReason("Project demo");
      if (!message.current.value)
        message.current.value = `Hi Mohamed, could you show me a demo of ${p.name}?`;
    };
    read();
    addEventListener("hashchange", read);
    const nav = (window as any).navigation;
    nav?.addEventListener?.("navigatesuccess", read);
    fetch("https://api.github.com/users/mahasufwazeed")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => Number.isInteger(d?.public_repos) && setRepos(d.public_repos))
      .catch(() => {});
    return () => {
      removeEventListener("hashchange", read);
      nav?.removeEventListener?.("navigatesuccess", read);
    };
  }, []);

  return (
    <section id="contact" className="contact onCobalt">
      <div className="wrap">
        <div className="contactLead">
          <h2>Have a question that needs software?</h2>
          <p>
            I’m open to internships in full-stack development and AI, and to
            working with early-stage teams. <ChennaiTime />
          </p>
          <div className="address">
            <a href={"mailto:" + email}>{email}</a>
            <button
              type="button"
              className="button small"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                } catch {
                  prompt("Copy the email address", email);
                }
              }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
          <ul className="profiles">
            {[
              ["GitHub", github, repos ? repos + " public repositories" : "@mahasufwazeed"],
              ["LinkedIn", linkedin, "Mohamed Mahasuf Wazeed"],
              ["LeetCode", leetcode, "@mahasuf"],
            ].map(([name, href, detail]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noreferrer">
                  <Brand name={name} />
                  <strong>{name}</strong>
                  <span>{detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget),
              name = String(data.get("name")).trim();
            location.href =
              "mailto:" +
              email +
              "?subject=" +
              encodeURIComponent(`${reason}: ${name}`) +
              "&body=" +
              encodeURIComponent(`${data.get("message")}\n\n${name}`);
            setOpened(true);
          }}
        >
          <fieldset>
            <legend>What is it about?</legend>
            <div className="reasons">
              {reasons.map((r) => (
                <label key={r}>
                  <input
                    type="radio"
                    name="reason"
                    checked={r === reason}
                    onChange={() => setReason(r)}
                  />
                  <span>{r}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Your name
            <input name="name" autoComplete="name" maxLength={80} required pattern=".*\S.*" />
          </label>
          <label>
            Message
            <textarea ref={message} name="message" rows={5} required maxLength={1000} />
          </label>
          <button className="button primary">Open email draft</button>
          <p role="status">
            {opened
              ? "Send the draft from your email app. If nothing opened, copy the address instead."
              : "This opens your email app with everything filled in. You send it from there."}
          </p>
        </form>
      </div>
    </section>
  );
}
