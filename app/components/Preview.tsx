import {
  Camera,
  Images,
  Upload,
  Heart,
  Signal,
  Wifi,
  BatteryFull,
  Settings,
  ChevronLeft,
  Copy,
} from "lucide-react";
import type { Project } from "../data";

function Phones({ love }: { love: boolean }) {
  return (
    <div className={"phones " + (love ? "love" : "pano")}>
      {[0, 1].map((i) => (
        <div key={i} className="phone">
          <div className="status">
            9:41 <Signal />
            <Wifi />
            <BatteryFull />
          </div>
          {love ? (
            i === 0 ? (
              <>
                <Heart fill="currentColor" className="loveMark" />
                <div className="phoneTitle">LoveVerse</div>
                <p>Our Little World, Just for Two.</p>
                <strong>Email Address</strong>
                <div className="field">your.email@example.com</div>
                <strong>Password</strong>
                <div className="field">••••••••</div>
                <b>Sign In to LoveVerse ♥</b>
                <p>OR QUICK SIGN IN</p>
                <b className="ghost">Sign in as Alex</b>
                <b className="ghost">Sign in as Emma</b>
                <p>New to LoveVerse? Create Account</p>
              </>
            ) : (
              <>
                <Heart className="loveMark" fill="currentColor" />
                <strong>LOVEVERSE</strong>
                <div className="phoneTitle">Connect Your Partner</div>
                <section>
                  1. Profile Label Selection
                  <div className="choices">
                    <b>Him</b> Her　 Partner
                  </div>
                </section>
                <section>
                  2. Your LoveVerse ID
                  <b className="ghost">
                    LV-A7K92MP4TX <Copy />
                  </b>
                </section>
                <section>
                  3. Enter Partner’s LoveVerse ID
                  <div className="field">LV-XXXXXXXXXX</div>
                  <b>Connect</b>
                </section>
              </>
            )
          ) : i === 0 ? (
            <>
              <div className="phoneBar">
                Panorama360
                <Settings />
              </div>
              <div className="heroApp">
                Capture everything.
                <p>
                  360° photospheres with real stitching, sensor guidance, and
                  immersive viewing.
                </p>
              </div>
              <b>
                <Camera />
                Start 360° capture
              </b>
              <b className="ghost">
                <Images />
                My panoramas
              </b>
              <b className="ghost">
                <Upload />
                Import 360° photo
              </b>
              <section>
                Capture tips
                <p>
                  Hold phone vertically and rotate around the camera, not your
                  body.
                </p>
                <p>Keep motion smooth. The app auto-captures when aligned.</p>
              </section>
            </>
          ) : (
            <>
              <div className="phoneBar">
                <ChevronLeft />
                Processing
              </div>
              <div className="phoneTitle">Building your 360° panorama</div>
              <div className="meter">45%</div>
              <section>
                Stage: Stitching<p>Creating stitch job...</p>
              </section>
              <p>Original images are preserved on device.</p>
              <b className="ghost">Back</b>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
const output = [
  [
    "Product",
    "Define user stories, constraints and measurable acceptance criteria.",
  ],
  [
    "Architect",
    "Assign module ownership and specify interfaces, dependencies and technology choices.",
  ],
  [
    "Design",
    "Specify accessible user flows, interaction states and reusable UI patterns.",
  ],
  [
    "Database",
    "Draft PostgreSQL schemas, Flyway migrations, constraints, indexes and caching policy.",
  ],
  [
    "Backend",
    "Write Spring Boot API and service code, with authorization and transactions.",
  ],
  [
    "Integration",
    "Implement third-party adapters including timeouts, retries and idempotency.",
  ],
  [
    "Frontend",
    "Write responsive React/Next.js TypeScript components against the API contracts.",
  ],
  [
    "DevOps",
    "Draft container, CI, monitoring, backup and recovery configurations.",
  ],
  [
    "Review",
    "Review code for correctness and maintainability. Cite defects and propose corrections.",
  ],
  [
    "Security",
    "Perform defensive static review of access control, privacy and secret handling. Recommend fixes; do not probe targets or develop exploits.",
  ],
  [
    "Performance",
    "Identify potential bottlenecks and design measurements without inventing benchmark results.",
  ],
  [
    "QA",
    "Write unit, integration and end-to-end tests. Map tests to acceptance criteria and distinguish proposed checks from executed checks.",
  ],
  ["Documentation", "Write setup, API, operations and troubleshooting guides."],
  [
    "Release",
    "Produce a readiness decision, migration and rollback checklist. Flag missing verification; do not deploy.",
  ],
];
function Console() {
  return (
    <div className="shell">
      <div>
        <i /> <i /> <i /> <strong>azya — zsh</strong>
      </div>
      <pre>
        <b>~/projects</b>　$ azya team
      </pre>
      {output.map(([role, task]) => (
        <div key={role}>
          <strong>{role}:</strong> {task}
        </div>
      ))}
      <pre>
        <b>~/projects</b>　$ ▍
      </pre>
    </div>
  );
}
function Benchmark() {
  return (
    <div className="bench">
      <strong>Peak memory, 12.5 million records</strong>
      <div>
        <span>First version</span>
        <i className="over">
          <b>Over 30 GB, crashed</b>
        </i>
      </div>
      <div>
        <span>Rebuilt</span>
        <i className="under" />
        <b>Under 2.5 GB</b>
      </div>
      <div className="limit">
        <span>16 GB laptop</span>
      </div>
    </div>
  );
}
/** The picture of a project. Screenshots are images, mockups are drawn here. */
export default function Preview({
  project: p,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <div
      className={"art art-" + p.slug + (large ? " expanded" : "")}
      // Drawn mockups are one picture to a screen reader, not a tiny page.
      {...(large && !p.shot
        ? { role: "img", "aria-label": p.name + ": " + p.shotLabel.toLowerCase() }
        : {})}
    >
      {p.shot ? (
        <div className="screen">
          <img
            loading={large ? "eager" : "lazy"}
            src={p.shot}
            alt={large ? p.name + ": " + p.shotLabel.toLowerCase() : ""}
          />
        </div>
      ) : p.kind === "Mobile" ? (
        <Phones love={p.slug === "loveverse"} />
      ) : p.slug === "azya" ? (
        <Console />
      ) : (
        <Benchmark />
      )}
    </div>
  );
}
