import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Links from "../../components/Links";
import Preview from "../../components/Preview";
import { bySlug, projects } from "../../data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = bySlug((await params).slug);
  const title = `${p.name}: ${p.category.toLowerCase().replace(/\bai\b/g, "AI").replace("amazon ml", "Amazon ML")}`;
  return {
    title,
    description: p.solution,
    alternates: { canonical: "/work/" + p.slug },
    openGraph: {
      title,
      description: p.solution,
      url: "/work/" + p.slug,
      images: ["/og.jpg"],
    },
  };
}

export default async function Work({ params }: Props) {
  const p = bySlug((await params).slug),
    next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <article className="wrap work">
        <Link className="back" href="/#work" transitionTypes={["close-work"]}>
          <ArrowLeft size={18} aria-hidden="true" />
          All projects
        </Link>
        <header>
          <div>
            <h1>{p.name}</h1>
            <p className="lede">{p.question ?? p.category}</p>
          </div>
          <Links project={p} />
        </header>
        <figure>
          <ViewTransition name={"shot-" + p.slug} share="morph" default="none">
            <div>
              <Preview project={p} large />
            </div>
          </ViewTransition>
          <figcaption>{p.shotLabel}</figcaption>
        </figure>

        <div className="workBody">
          <section>
            <h2>The problem</h2>
            <p>{p.problem}</p>
          </section>
          <section>
            <h2>What it does</h2>
            <p>{p.solution}</p>
          </section>
          {p.flow && (
            <section className="flow">
              <h2>{p.flow.title}</h2>
              <ol>
                {p.flow.steps.map(([name, text]) => (
                  <li key={name}>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}
          {p.notes && (
            <section>
              <h2>Worth knowing</h2>
              <ul className="notes">
                {p.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              {p.status && <p className="caveat">{p.status}</p>}
            </section>
          )}
          <section>
            <h2>Built with</h2>
            <p>{p.stack.join(", ")}</p>
          </section>
        </div>
      </article>
      <Link className="nextWork onCobalt" href={"/work/" + next.slug}>
        <span className="wrap">
          <span>Next project</span>
          <strong>{next.name}</strong>
          <span>{next.category}</span>
          <ArrowRight size={44} aria-hidden="true" />
        </span>
      </Link>
    </>
  );
}
