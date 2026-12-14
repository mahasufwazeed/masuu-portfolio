export const github = "https://github.com/mahasufwazeed";
export const linkedin =
  "https://www.linkedin.com/in/mohamed-mahasuf-wazeed-599623300";
export const email = "Mohamedmahasufwazeed@gmail.com";
export const projects = [
  {
    name: "AgriVeda AI",
    kind: "AI",
    shot: "/agriveda-ai.webp",
    category: "Agricultural intelligence",
    problem:
      "Crop planning means juggling weather forecasts, planting dates and buyer commitments.",
    solution:
      "I built a multilingual platform that brings crop guidance, weather insights and a farm calendar together with digital records and pre-harvest agreements.",
    stack: ["AI / ML", "Full-stack web", "Multilingual UI"],
    demo: "https://agriveda-ai.vercel.app/",
  },
  {
    name: "PART",
    kind: "Web",
    shot: "/part-rose.webp",
    category: "Hyperlocal task marketplace",
    problem: "Small paid jobs are hard to find when listings ignore proximity.",
    solution:
      "I’m building a map where people can post, find and accept nearby work. The product connects location-based discovery with Google sign-in and persistent sessions.",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Firebase",
      "Leaflet",
      "OpenStreetMap",
    ],
    demo: "https://part-rose.vercel.app/",
    repo: github + "/PART",
  },
  {
    name: "FinX",
    kind: "Web",
    shot: "/fin.webp",
    category: "B2B milestone payments",
    problem:
      "Buyers and vendors need a shared record of what was delivered and when payments are due.",
    solution:
      "I’m co-developing milestone approvals, transaction tracking and dispute workflows. The design connects escrow and settlement requests to banking partners, with an audit trail for reconciliation.",
    stack: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "Redis", "Docker"],
    repo: github + "/FinX-",
  },
  {
    name: "RXEN",
    kind: "Web",
    shot: "/rxen.webp",
    category: "Healthcare SaaS",
    problem:
      "Prescription writing adds repetitive work to busy clinical visits.",
    solution:
      "RXEN brings pediatric dose calculations, formulation selection and prescription generation into a single workspace for clinicians.",
    stack: ["Healthcare SaaS", "JavaScript"],
    demo: "https://www.rxen.in/",
  },
  {
    name: "Enterprise Agent Platform",
    kind: "AI",
    category: "Multi-agent workflow orchestration",
    problem:
      "Long-running AI tasks need a way to coordinate multiple services and recover when an individual step fails.",
    solution:
      "The platform pairs LangGraph agents with Temporal workflows and separate APIs for managing execution and state.",
    stack: [
      "LangGraph",
      "Temporal",
      "FastAPI",
      "NestJS",
      "PostgreSQL",
      "Kafka",
    ],
    repo: github + "/enterprise-agent-platform",
  },
  {
    name: "LoveVerse",
    kind: "Mobile",
    category: "Shared 3D spaces for couples",
    problem:
      "For long-distance couples, a chat thread can miss the feeling of spending time in the same room.",
    solution:
      "LoveVerse creates a shared 3D room on Android with customizable avatars and synchronized interactions.",
    stack: ["Three.js", "Expo GL", "Android"],
    repo: github + "/LOVEVERSE-",
  },
  {
    name: "EcoSmart",
    kind: "AI",
    category: "Waste collection intelligence",
    problem:
      "Fixed collection schedules can miss overflowing bins and send trucks to nearly empty ones.",
    solution:
      "EcoSmart explores bin overflow prediction, route planning and environmental reporting for city teams.",
    stack: ["React", "TypeScript", "Gemini", "Recharts"],
    privateRepo: true,
  },
  {
    name: "Customer Care AI",
    kind: "AI",
    category: "Enterprise support agent orchestration",
    problem:
      "Customer support requests need a consistent route from the interface to the agents handling them.",
    solution:
      "This project connects a React support interface to a JavaScript agent orchestrator and a PostgreSQL data layer.",
    stack: ["React", "JavaScript", "PostgreSQL"],
    repo: github + "/customer-care-enterprise-ai-model",
  },
  {
    name: "Panorama360",
    kind: "Mobile",
    category: "360° capture and image stitching",
    problem:
      "Creating a panorama on a phone requires consistent overlap between shots and accurate alignment.",
    solution:
      "An Android capture planner uses camera and sensor data to guide each shot. A Python service stitches the session into a spherical panorama for the viewer.",
    stack: ["Kotlin", "CameraX", "OpenCV", "Python", "FastAPI"],
    repo: github + "/12-SS",
  },
  {
    name: "Azya",
    kind: "Developer tools",
    category: "Software development team for the terminal",
    problem:
      "Switching between engineering roles can leave gaps in planning and review.",
    solution:
      "Azya packages 14 software development roles in a Python command-line tool that also installs as a coding assistant skill.",
    stack: ["Python", "CLI", "Agent skills"],
    repo: github + "/azya",
  },
];
export const timeline = [
  [
    "Product engineering",
    "FinX & PART",
    "Ongoing",
    "I work on both sides of a marketplace, from the vendor waiting for approval to the person looking for work nearby. These projects are where I practice turning startup ideas into working software.",
  ],
  [
    "Event coordinator",
    "VISTAS AI Club",
    "Campus activities",
    "I coordinated “Gen AI: Start From Scratch” and helped organize INSPIREX 2026 at VISTAS. I also participated in NexHack 2.0 and the MEDNEXUS ’26 healthcare AI hackathon.",
  ],
  [
    "Machine Learning Intern",
    "Unlox",
    "Jun – Aug 2026",
    "Completed hands-on machine learning projects through the Edge ML certification and Job Bridge program.",
  ],
  [
    "DevOps Intern",
    "Ash7hub",
    "Oct 2025 – Jan 2026",
    "Containerized applications with Docker, supported Jenkins pipelines and automated Linux administration tasks with shell scripts.",
  ],
  [
    "Web Development Intern",
    "Zidio Development",
    "Jul – Sep 2025",
    "Built responsive React interfaces and Express APIs, implemented JWT sign-in and tested MongoDB-backed endpoints with Postman.",
  ],
];
export const skills = [
  [
    "Frontend",
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
  ],
  [
    "Backend",
    "Java",
    "Spring Boot",
    "Python",
    "REST APIs",
    "Node.js",
    "Express.js",
  ],
  ["Databases", "PostgreSQL", "Redis", "MongoDB", "Firebase"],
  [
    "AI & data science",
    "Machine learning",
    "Generative AI",
    "AI agents",
    "TensorFlow",
    "scikit-learn",
    "Pandas",
    "NumPy",
  ],
  [
    "Cloud & tools",
    "Azure fundamentals",
    "Git",
    "GitHub",
    "Docker",
    "Linux",
    "Jenkins",
    "Postman",
  ],
];
