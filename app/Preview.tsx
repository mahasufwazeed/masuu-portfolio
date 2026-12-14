import { useRef, useEffect } from "react";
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
import { projects } from "./data";

const labels = [
  "App screenshot",
  "App screenshot",
  "Sandbox screenshot",
  "App screenshot",
  "Console · sample data",
  "Mobile UI mockup",
  "Dashboard · sample data",
  "Chat · demo state",
  "Mobile UI mockup",
  "CLI output",
];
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
                <h4>LoveVerse</h4>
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
                <h4>Connect Your Partner</h4>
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
              <h4>Building your 360° panorama</h4>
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
function DocumentPreview({ file }: { file: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const el = ref.current!,
      parent = el.parentElement!;
    const resize = new ResizeObserver(
      ([e]) =>
        (el.style.transform = "scale(" + e.contentRect.width / 1400 + ")"),
    );
    resize.observe(parent);
    return () => resize.disconnect();
  }, []);
  return (
    <div className="snapshot">
      <iframe
        ref={ref}
        src={"/previews/" + file + ".html"}
        title={file + " interface preview"}
        sandbox=""
        tabIndex={-1}
        loading="lazy"
      />
    </div>
  );
}
export default function Preview({
  index: i,
  large = false,
}: {
  index: number;
  large?: boolean;
}) {
  const p = projects[i];
  return (
    <div
      className={"art art" + i + (large ? " expanded" : "")}
      aria-hidden="true"
    >
      {p.shot ? (
        <div className="screen">
          <img loading={large ? "eager" : "lazy"} src={p.shot} alt="" />
        </div>
      ) : i === 5 || i === 8 ? (
        <Phones love={i === 5} />
      ) : i === 9 ? (
        <Console />
      ) : (
        <DocumentPreview file={i === 4 ? "agent" : i === 6 ? "eco" : "care"} />
      )}
      <div className="previewNote">{labels[i]}</div>
    </div>
  );
}
