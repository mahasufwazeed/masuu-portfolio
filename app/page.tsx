import Link from "next/link";
import { ArrowDown, Download } from "lucide-react";
import Circuit from "./components/Circuit";
import Contact from "./components/Contact";
import Links from "./components/Links";
import Preview from "./components/Preview";
import ProjectIndex from "./components/ProjectIndex";
import Skills from "./components/Skills";
import Stage from "./stage/Stage";
import { events, leads, projects, training } from "./data";
import { resume } from "./site";

export default function Page() {
  return (
    <>
      <div className="stage onStage">
        <Stage />
        <div className="stageText">
          <section className="hero" aria-label="Introduction">
            <div className="panel">
              <h1>
                <span>Mohamed</span> <span>Mahasuf</span> <span>Wazeed</span>
              </h1>
              <p>
                I’m a full-stack developer and AI student in Chennai. I start
                with a practical question, then build the software that answers
                it. I’m open to full-stack and AI jobs.
              </p>
              <div className="actions">
                <a className="button primary" href="#work">
                  See all projects
                </a>
                <a className="button" href={resume} download>
                  <Download size={18} aria-hidden="true" />
                  Résumé
                </a>
              </div>
              <a className="cue" href={"#ask-" + leads[0].slug}>
                <ArrowDown size={18} aria-hidden="true" />
                See five of those questions
              </a>
            </div>
          </section>
          {leads.map((p) => (
            <section
              key={p.slug}
              id={"ask-" + p.slug}
              className="step"
              data-step
              aria-labelledby={"q-" + p.slug}
            >
              <div className="panel">
                <h2 id={"q-" + p.slug}>{p.question}</h2>
                <Link className="named" href={"/work/" + p.slug}>
                  {p.name}
                </Link>
                <p>{p.solution}</p>
                <Link
                  className="stepShot"
                  href={"/work/" + p.slug}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <Preview project={p} />
                </Link>
                <Links project={p} />
              </div>
            </section>
          ))}
        </div>
      </div>

      <section id="work" className="wrap section">
        <h2>All {projects.length} projects</h2>
        <ProjectIndex />
      </section>

      <section id="experience" className="wrap section">
        <h2>Four internships, one club, two products</h2>
        <Circuit />
      </section>

      <section id="skills" className="wrap section">
        <h2>Skills, and where I used them</h2>
        <Skills />
      </section>

      <section id="about" className="wrap section about">
        <img
          src="/profile.jpg"
          alt="Mohamed at a table in the campus canteen, looking to one side"
          width="400"
          height="400"
          loading="lazy"
        />
        <div>
          <h2>About me</h2>
          <p>
            I’m a third-year B.Tech student in Artificial Intelligence and Data
            Science at VISTAS, Chennai. I like to start with a practical
            question. How can a farmer plan a crop cycle, or a vendor know when
            a payment is due?
          </p>
          <p>
            I build interfaces, backend APIs and machine learning prototypes
            around those questions. Alongside product development, I’m practicing
            data structures and algorithms and learning how cloud infrastructure
            keeps applications running.
          </p>
          <p>
            Right now I’m a Product Engineering Intern at Twelve Space Studio in
            Chennai, working on Boring360, a platform for 360° photography and
            virtual tours.
          </p>
          <p className="degree">
            <strong>
              B.Tech, Artificial Intelligence and Data Science
            </strong>
            Vels Institute of Science, Technology &amp; Advanced Studies
            (VISTAS). Expected May 2028.
          </p>
        </div>
      </section>

      <section id="training" className="wrap section ledger">
        {[
          { title: "Training", list: training as typeof events },
          { title: "Hackathons and events", list: events },
        ].map(({ title, list }) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>
              {list.map((t) => (
                <li key={t.name}>
                  <strong>{t.name}</strong>
                  <span>
                    {t.award && <b className="award">{t.award}</b>} {t.by}
                  </span>
                  <span className="date">{t.date}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Contact />
    </>
  );
}
