import { github } from "./site";

export type Project = {
  slug: string;
  name: string;
  kind: "AI" | "Web" | "Mobile" | "Developer tools";
  category: string;
  /** Set on the projects told in the scrolling story at the top of the page. */
  question?: string;
  problem: string;
  solution: string;
  /** What happens, in order. Taken from the repository, or omitted. */
  flow?: { title: string; steps: [string, string][] };
  notes?: string[];
  status?: string;
  stack: string[];
  shot?: string;
  /** What the picture is, so a mockup is never mistaken for a screenshot. */
  shotLabel: string;
  demo?: string;
  repo?: string;
  privateRepo?: boolean;
};

export const projects: Project[] = [
  {
    slug: "agriveda-ai",
    name: "AgriVeda AI",
    kind: "AI",
    category: "Farm planning and buyer agreements",
    question: "When should a farmer plant, and who will buy the crop?",
    problem:
      "Crop planning means juggling weather forecasts, planting dates and buyer commitments.",
    solution:
      "I built a multilingual platform that brings crop guidance, weather insights and a farm calendar together with digital records and pre-harvest agreements.",
    notes: [
      "A farmer can ask a question by voice, by typing, or by uploading a photo.",
      "The dashboard puts crop health, soil, weather risk and irrigation on one screen, with a recommendation in plain words.",
      "Farmers, vendors and buyers use the same platform, so a harvest can be promised before it is cut.",
    ],
    stack: ["AI / ML", "Full-stack web", "Multilingual UI"],
    shot: "/agriveda-ai.webp",
    shotLabel: "App screenshot with a demo account",
    demo: "https://agriveda-ai.vercel.app/",
  },
  {
    slug: "part",
    name: "PART",
    kind: "Web",
    category: "Paid tasks from people nearby",
    question: "Who nearby could do this job today?",
    problem: "Small paid jobs are hard to find when listings ignore proximity.",
    solution:
      "I’m building a map where people can post, find and accept nearby work. The product connects location-based discovery with Google sign-in and persistent sessions.",
    flow: {
      title: "The life of a task",
      steps: [
        ["Draft", "Someone describes the job. Only they can see it."],
        ["Open", "It appears on the map for people within the chosen radius."],
        [
          "Assigned",
          "One person is confirmed. Only now do they see the exact address.",
        ],
        ["In progress", "Work starts. Either side can still raise a dispute."],
        [
          "Completion submitted",
          "The worker marks it done. The poster confirms, or sends it back.",
        ],
        ["Completed", "Reviews open. A finished task can’t change again."],
      ],
    },
    notes: [
      "A task can only move along allowed paths. Anything else is rejected as an invalid transition.",
      "Search covers 1, 3, 5, 10 or 20 km around a Chennai neighbourhood.",
      "Disputed tasks go to an admin, who can complete, cancel or resume them.",
    ],
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Firebase",
      "Leaflet",
      "OpenStreetMap",
    ],
    shot: "/part-rose.webp",
    shotLabel: "App screenshot",
    demo: "https://part-rose.vercel.app/",
    repo: github + "/PART",
  },
  {
    slug: "finx",
    name: "FinX",
    kind: "Web",
    category: "Milestone payments between businesses",
    question: "How does a vendor know when a payment is due?",
    problem:
      "Buyers and vendors need a shared record of what was delivered and when payments are due.",
    solution:
      "I’m co-developing milestone approvals, transaction tracking and dispute workflows. The design connects escrow and settlement requests to banking partners, with an audit trail for reconciliation.",
    flow: {
      title: "From handshake to settlement",
      steps: [
        [
          "Verify both companies",
          "Business records are checked, and a small test deposit confirms the bank account.",
        ],
        [
          "Agree on milestones",
          "The milestones must add up to exactly the deal amount.",
        ],
        [
          "Sign",
          "Both sides sign the same version of the agreement, fixed by a SHA-256 hash.",
        ],
        [
          "Fund",
          "The buyer pays into a virtual account, and the ledger records a matching debit and credit.",
        ],
        [
          "Deliver and approve",
          "The vendor submits the work. The buyer reviews it.",
        ],
        [
          "Settle",
          "Ten server-side checks run before any payout is released.",
        ],
        [
          "Reconcile",
          "Bank statements are compared with FinX’s own records.",
        ],
      ],
    },
    notes: [
      "Trying to pay the same milestone twice is rejected, even with a new request key.",
      "Every movement of money is a double entry, so total debits always equal total credits.",
      "The repository reports 179 passing backend tests, including one that runs the whole flow.",
    ],
    status:
      "FinX runs in sandbox mode against a mock banking provider. No real money moves.",
    stack: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "Redis", "Docker"],
    shot: "/fin.webp",
    shotLabel: "Sandbox screenshot",
    repo: github + "/FinX-",
  },
  {
    slug: "rxen",
    name: "RXEN",
    kind: "Web",
    category: "Prescriptions for children",
    question: "What dose does a child this size need?",
    problem:
      "Prescription writing adds repetitive work to busy clinical visits.",
    solution:
      "RXEN brings pediatric dose calculations, formulation selection and prescription generation into a single workspace for clinicians.",
    notes: [
      "Doctors, nurses, hospital admins and clinic admins each sign in to their own workspace.",
      "Dose limits are designed around weight, body surface area and organ clearance.",
      "Alerts cover drug interactions, duplicate therapy and severe allergies.",
    ],
    stack: ["Healthcare SaaS", "JavaScript"],
    shot: "/rxen.webp",
    shotLabel: "App screenshot",
    demo: "https://www.rxen.in/",
  },
  {
    slug: "entity-resolution",
    name: "Entity Resolution",
    kind: "AI",
    category: "Amazon ML Challenge 2026 entry",
    question: "Are these two records the same business?",
    problem:
      "The same company appears in three datasets under different spellings. There are over 12.5 million records, and the first version ran out of memory on a 16 GB laptop.",
    solution:
      "The rebuilt pipeline streams one country at a time, narrows each business to a short list of likely matches, then scores the pairs with a LightGBM model. Peak memory fell from over 30 GB to under 2.5 GB.",
    flow: {
      title: "How a match is found",
      steps: [
        [
          "Split by country",
          "France, the US and India are processed one after another, and memory is freed between them.",
        ],
        [
          "Shortlist",
          "Indexes on names, sorted words and postal codes return at most 40 candidates for common prefixes.",
        ],
        [
          "Compare",
          "Each pair becomes 24 numeric features, at about 87,000 pairs a second.",
        ],
        [
          "Score",
          "LightGBM rates each pair against a threshold tuned for macro F0.5, which favours precision.",
        ],
        [
          "Write and check",
          "Results go through a SQLite buffer, then a validator checks every competition rule.",
        ],
      ],
    },
    notes: [
      "Text normalisation got 35 times faster: 2.76 s down to 0.08 s per million strings.",
      "Entities are scored in batches of 10,000, so only the current batch is held in memory.",
    ],
    status: "Performance figures come from the benchmarks in the repository.",
    stack: ["Python", "LightGBM", "scikit-learn", "Pandas", "NumPy"],
    shotLabel: "Benchmarks from the repository",
    repo: github + "/Amazon-ml-challange-",
  },
  {
    slug: "enterprise-agent-platform",
    name: "Enterprise Agent Platform",
    kind: "AI",
    category: "Coordinating long-running AI agents",
    problem:
      "Long-running AI tasks need a way to coordinate multiple services and recover when an individual step fails.",
    solution:
      "The platform pairs LangGraph agents with Temporal workflows and separate APIs for managing execution and state.",
    flow: {
      title: "The path of a request",
      steps: [
        ["Guest API", "A NestJS service receives the request."],
        ["Identity and access", "Checks who is asking and what they may do."],
        [
          "Agent core",
          "LangGraph plans the work. Temporal keeps each step, so a failed one can be retried.",
        ],
        ["Model router", "Chooses which language model handles the call."],
        ["Tool gateway", "Runs outside tools behind permissions and audit logs."],
        ["Memory service", "Stores the conversation and context for next time."],
      ],
    },
    notes: [
      "Each service has its own API and can be started together with one Docker Compose file.",
      "An admin console shows what the agents are doing.",
    ],
    stack: [
      "LangGraph",
      "Temporal",
      "FastAPI",
      "Python",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Docker",
    ],
    shot: "/shots/agent.webp",
    shotLabel: "Console with sample data",
    repo: github + "/enterprise-agent-platform",
  },
  {
    slug: "loveverse",
    name: "LoveVerse",
    kind: "Mobile",
    category: "A shared 3D room for couples",
    problem:
      "For long-distance couples, a chat thread can miss the feeling of spending time in the same room.",
    solution:
      "LoveVerse creates a shared 3D room on Android with customizable avatars and synchronized interactions.",
    flow: {
      title: "Getting two people into one room",
      steps: [
        [
          "Invite",
          "One partner creates a space and gets a six-character code. It works once and expires after 48 hours.",
        ],
        [
          "Pair",
          "The database locks the space while the second person joins, so a third never can.",
        ],
        [
          "Meet",
          "Both avatars appear in the same Three.js room and can hug, dance or sit together.",
        ],
        [
          "Watch",
          "Video stays in step. Drift under 750 ms is ignored, and anything more triggers a seek.",
        ],
      ],
    },
    notes: [
      "Games for two include tic-tac-toe, a quiz with simultaneous reveal, and truth or dare.",
      "Row-level security keeps each couple’s messages and memories private to them.",
    ],
    stack: [
      "Three.js",
      "React Native",
      "Expo GL",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Android",
    ],
    shotLabel: "Mobile UI mockup",
    repo: github + "/LOVEVERSE-",
  },
  {
    slug: "ecosmart",
    name: "EcoSmart",
    kind: "AI",
    category: "Smarter waste collection",
    problem:
      "Fixed collection schedules can miss overflowing bins and send trucks to nearly empty ones.",
    solution:
      "EcoSmart explores bin overflow prediction, route planning and environmental reporting for city teams.",
    stack: ["React", "TypeScript", "Gemini", "Recharts"],
    shot: "/shots/eco.webp",
    shotLabel: "Dashboard with fictional data",
    privateRepo: true,
  },
  {
    slug: "customer-care-ai",
    name: "Customer Care AI",
    kind: "AI",
    category: "Support agents with a human fallback",
    problem:
      "Customer support requests need a consistent route from the interface to the agents handling them.",
    solution:
      "This project connects a React support interface to a JavaScript agent orchestrator and a PostgreSQL data layer.",
    flow: {
      title: "How a ticket is handled",
      steps: [
        ["Ask", "A request from the React interface becomes a ticket."],
        ["Understand", "A language model works out what the person wants."],
        [
          "Investigate",
          "Billing, CRM and logistics agents look things up at the same time.",
        ],
        [
          "Check",
          "The findings are combined, given a confidence score, and run through fraud and policy checks.",
        ],
        [
          "Act or hand over",
          "Low-risk, high-confidence tickets are completed. The rest go to a person.",
        ],
      ],
    },
    notes: [
      "Tickets, transactions and agent logs are stored separately, so every decision can be traced.",
    ],
    stack: ["React", "JavaScript", "Node.js", "Express.js", "PostgreSQL"],
    shot: "/shots/care.webp",
    shotLabel: "Chat in demo state",
    repo: github + "/customer-care-enterprise-ai-model",
  },
  {
    slug: "panorama360",
    name: "Panorama360",
    kind: "Mobile",
    category: "360° photos from a phone",
    problem:
      "Creating a panorama on a phone requires consistent overlap between shots and accurate alignment.",
    solution:
      "An Android capture planner uses camera and sensor data to guide each shot. A Python service stitches the session into a spherical panorama for the viewer.",
    flow: {
      title: "From first shot to sphere",
      steps: [
        [
          "Plan",
          "The app measures the camera’s field of view and works out how many shots it needs.",
        ],
        [
          "Capture",
          "A marker turns green when the phone is aligned and steady, and the photo takes itself.",
        ],
        ["Upload", "Originals go to the server with the phone’s exact pose."],
        [
          "Match",
          "OpenCV finds shared features between photos and corrects their rotation.",
        ],
        [
          "Project",
          "Photos are mapped onto a sphere, with exposure evened out and small gaps filled.",
        ],
        ["View", "The result opens in a viewer you can drag, zoom or tilt."],
      ],
    },
    notes: [
      "If stitching fails, the original photos are kept.",
      "Missing coverage is reported instead of being filled with invented detail.",
    ],
    status:
      "The stitching engine passes its synthetic tests. Real photo sets still need tuning on devices.",
    stack: ["Kotlin", "CameraX", "OpenCV", "Python", "FastAPI", "Docker"],
    shotLabel: "Mobile UI mockup",
    repo: github + "/12-SS",
  },
  {
    slug: "azya",
    name: "Azya",
    kind: "Developer tools",
    category: "A 14-role software team in the terminal",
    problem:
      "Switching between engineering roles can leave gaps in planning and review.",
    solution:
      "Azya packages 14 software development roles in a Python command-line tool that also installs as a coding assistant skill.",
    flow: {
      title: "What one run does",
      steps: [
        ["Brief", "You describe what to build in a sentence."],
        [
          "Hand off",
          "Each role, from product to release, writes its part and passes it on.",
        ],
        [
          "Review",
          "You get 14 numbered Markdown files to read before anything is built.",
        ],
      ],
    },
    notes: [
      "It has no runtime dependencies beyond Python 3.10.",
      "Installs as a skill for Codex, Claude Code or Antigravity.",
      "If a run fails partway, the finished handoffs are kept.",
    ],
    stack: ["Python", "CLI", "Agent skills"],
    shotLabel: "CLI output",
    repo: github + "/azya",
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;
export const leads = projects.filter((p) => p.question);

export type Stop = {
  short: string;
  role: string;
  org: string;
  date: string;
  text: string;
  skills: string[];
};
/** In the order they happened. The circuit is driven in this order. */
export const stops: Stop[] = [
  {
    short: "Zidio",
    role: "Web Development Intern",
    org: "Zidio Development",
    date: "Jul to Sep 2025",
    text: "Built responsive React interfaces and Express APIs, implemented JWT sign-in and tested MongoDB-backed endpoints with Postman.",
    skills: ["React", "Node.js", "Express.js", "MongoDB", "REST APIs", "Postman"],
  },
  {
    short: "Ash7hub",
    role: "DevOps Intern",
    org: "Ash7hub",
    date: "Oct 2025 to Jan 2026",
    text: "Containerized applications with Docker, supported Jenkins pipelines and automated Linux administration tasks with shell scripts.",
    skills: ["Docker", "Jenkins", "Linux", "Git"],
  },
  {
    short: "Unlox",
    role: "Machine Learning Intern",
    org: "Unlox",
    date: "Jun to Aug 2026",
    text: "Completed hands-on machine learning projects through the Edge ML certification and Job Bridge program.",
    skills: ["Machine learning"],
  },
  {
    short: "AI Club",
    role: "Event Coordinator",
    org: "VISTAS AI Club",
    date: "2026",
    text: "Planned and ran “Gen AI: Start From Scratch” for students, and joined the organizing team for the INSPIRE X 2026 hackathon.",
    skills: ["Generative AI"],
  },
  {
    short: "FinX & PART",
    role: "Product engineering",
    org: "FinX and PART",
    date: "Ongoing",
    text: "I work on both sides of a marketplace, from the vendor waiting for approval to the person looking for work nearby. These projects are where I practice turning startup ideas into working software.",
    skills: [],
  },
  {
    short: "Twelve Space",
    role: "Product Engineering Intern",
    org: "Twelve Space Studio",
    date: "Dec 2026 to now",
    text: "I’m working on Boring360, a platform for 360° photography and virtual tours. I build product features, improve panorama stitching and image processing, and help with interface design, debugging and performance. I also research competitors and pricing to inform product strategy.",
    skills: [],
  },
];

export const training: { name: string; by: string; date: string; skills?: string[] }[] = [
  {
    name: "Build with AI Bootcamp",
    by: "Google for Developers, Chennai",
    date: "Aug 2026",
    skills: ["AI agents", "Generative AI"],
  },
  {
    name: "Machine Learning Certification",
    by: "Unlox Edge",
    date: "2026",
    skills: ["Machine learning"],
  },
  {
    name: "Secure Application Development with Spring Boot and JWT",
    by: "SRM IST, national-level workshop",
    date: "Sep 2025",
    skills: ["Spring Boot", "Java"],
  },
  {
    name: "Security, Compliance and Identity Fundamentals on Azure",
    by: "Imarticus Learning, 30 hours",
    date: "2025",
    skills: ["Azure fundamentals"],
  },
  { name: "Power BI Workshop", by: "OfficeMaster", date: "Jun 2025" },
];
export const events: { name: string; by: string; date: string; award?: string }[] = [
  {
    name: "INSPIRE X Hackathon 2026",
    award: "3rd prize",
    by: "Team GENX CODERZ, VISTAS",
    date: "Aug to Sep 2026",
  },
  { name: "NexHack 2.0", by: "NexVerse IITM, online round", date: "Sep 2026" },
  { name: "Recursion Chapter 2", by: "technoVIT ’26, VIT Chennai", date: "Sep 2026" },
  { name: "MEDNEXUS ’26", by: "Healthcare AI hackathon, VISTAS", date: "Feb to Mar 2026" },
  { name: "Debug the Code", by: "VISTAS Coding Club", date: "Jul 2025" },
];

export const skillGroups: [string, string[]][] = [
  ["Frontend", ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"]],
  ["Backend", ["Java", "Spring Boot", "Python", "Node.js", "Express.js", "REST APIs"]],
  ["Data", ["PostgreSQL", "Redis", "MongoDB", "Firebase"]],
  ["AI and machine learning", ["Machine learning", "AI agents", "Generative AI", "scikit-learn", "Pandas", "NumPy", "TensorFlow"]],
  ["Tools and cloud", ["Docker", "Git", "GitHub", "Linux", "Jenkins", "Postman", "Azure fundamentals"]],
];

/** Skills that a project shows without listing them in its stack. */
const implied: Record<string, string[]> = {
  "entity-resolution": ["Machine learning"],
  "enterprise-agent-platform": ["AI agents", "Generative AI", "REST APIs"],
  "customer-care-ai": ["AI agents", "Generative AI"],
  azya: ["AI agents"],
  panorama360: ["REST APIs"],
  finx: ["REST APIs"],
};
export type Proof = { label: string; detail: string; href: string };
/** Where a skill was used. An empty list means it is only on the résumé. */
export function proof(skill: string): Proof[] {
  const own = ["HTML", "CSS", "TypeScript", "React", "Next.js", "Git", "GitHub"];
  return [
    ...projects
      .filter((p) => p.stack.includes(skill) || implied[p.slug]?.includes(skill))
      .map((p) => ({ label: p.name, detail: p.category, href: "/work/" + p.slug })),
    ...stops
      .filter((s) => s.skills.includes(skill))
      .map((s) => ({ label: s.org, detail: s.role + ", " + s.date, href: "/#experience" })),
    ...training
      .filter((t) => t.skills?.includes(skill))
      .map((t) => ({ label: t.name, detail: t.by, href: "/#training" })),
    ...(own.includes(skill)
      ? [{ label: "This website", detail: "Source on GitHub", href: github + "/masuu-portfolio" }]
      : []),
  ];
}
