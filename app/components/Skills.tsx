"use client";
import { useState } from "react";
import Link from "next/link";
import { proof, skillGroups } from "../data";

const all = Object.fromEntries(
  skillGroups.flatMap(([, list]) => list.map((s) => [s, proof(s)])),
);

export default function Skills() {
  const [skill, setSkill] = useState("Spring Boot");
  const found = all[skill];
  return (
    <div className="skills">
      <div>
        {skillGroups.map(([group, list]) => (
          <section key={group} className="skillGroup" aria-label={group}>
            <h3>{group}</h3>
            <ul>
              {list.map((s) => (
                <li key={s}>
                  {all[s].length ? (
                    <button
                      type="button"
                      aria-pressed={s === skill}
                      aria-controls="proof"
                      onClick={() => setSkill(s)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setSkill(s)}
                    >
                      {s}
                    </button>
                  ) : (
                    <span>{s}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="proof" id="proof" aria-live="polite">
        <h3>{skill}</h3>
        <p>
          Used in {found.length} {found.length === 1 ? "place" : "places"}
        </p>
        <ul key={skill}>
          {found.map((f) => (
            <li key={f.label}>
              <Link href={f.href}>
                <strong>{f.label}</strong>
                <span>{f.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
