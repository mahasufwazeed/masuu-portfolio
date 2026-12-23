import Link from "next/link";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import type { Project } from "../data";
import { Brand } from "./icons";

export default function Links({ project: p }: { project: Project }) {
  return (
    <div className="links">
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noreferrer">
          {p.slug === "rxen" ? "Visit rxen.in" : "Live demo"}
          <ArrowUpRight size={17} aria-hidden="true" />
          <span className="sr-only"> of {p.name}, opens in a new tab</span>
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noreferrer">
          <Brand name="GitHub" size={17} />
          Code
          <span className="sr-only"> for {p.name}, opens in a new tab</span>
        </a>
      )}
      {!p.demo && (
        <Link href={"/?demo=" + p.slug + "#contact"}>
          Ask for a demo<span className="sr-only"> of {p.name}</span>
        </Link>
      )}
      {p.privateRepo && (
        <span>
          <LockKeyhole size={15} aria-hidden="true" />
          Private code
        </span>
      )}
    </div>
  );
}
