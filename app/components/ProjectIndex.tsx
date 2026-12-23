"use client";
import { useState, ViewTransition } from "react";
import Link from "next/link";
import { projects } from "../data";
import Preview from "./Preview";

const kinds = ["All", "AI", "Web", "Mobile", "Developer tools"];

export default function ProjectIndex() {
  const [kind, setKind] = useState("All"),
    [active, setActive] = useState(projects[0].slug);
  const shown = projects.filter((p) => kind === "All" || p.kind === kind),
    current = shown.find((p) => p.slug === active) ?? shown[0];
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by type">
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === kind}
            onClick={() => setKind(k)}
          >
            {k}
            <span>
              {projects.filter((p) => k === "All" || p.kind === k).length}
            </span>
          </button>
        ))}
      </div>
      <div className="index">
        <ul>
          {shown.map((p) => (
            <li
              key={p.slug}
              className={p === current ? "row isCurrent" : "row"}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(p.slug)}
              onFocus={() => setActive(p.slug)}
            >
              <div className="thumb" aria-hidden="true">
                <Preview project={p} />
              </div>
              <div>
                <h3>
                  <Link href={"/work/" + p.slug} transitionTypes={["open-work"]}>
                    {p.name}
                  </Link>
                </h3>
                <p>{p.category}</p>
              </div>
              <span className="rowKind">{p.kind}</span>
            </li>
          ))}
        </ul>
        <div className="indexPreview" aria-hidden="true">
          <ViewTransition name={"shot-" + current.slug} share="morph" default="none">
            <div key={current.slug} className="indexShot">
              <Preview project={current} />
            </div>
          </ViewTransition>
          <p>{current.solution}</p>
          <span className="stackLine">{current.stack.join(", ")}</span>
        </div>
      </div>
    </>
  );
}
