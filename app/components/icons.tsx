import { CodeXml } from "lucide-react";

const paths = {
  LinkedIn:
    "M2 1h20q1 0 1 1v20q0 1-1 1H2q-1 0-1-1V2q0-1 1-1M5.8 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8M4.2 9v11h3.3V9zm5.5 0v11H13v-6c0-3.2 4-3.4 4 0v6h3.3v-6.8c0-5.1-5.1-5.3-7.3-2.9V9z",
  GitHub:
    "M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.2-3.1 0 0 1-.4 3.3 1.2a11.9 11.9 0 0 1 6 0C17.5 4.8 18.5 5.2 18.5 5.2c.7 1.6.3 2.8.2 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.5 5.8.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6",
};
export function Brand({ name, size = 20 }: { name: string; size?: number }) {
  if (!(name in paths)) return <CodeXml size={size} aria-hidden="true" />;
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={paths[name as keyof typeof paths]} fillRule="evenodd" />
    </svg>
  );
}
export function Mark() {
  return (
    <svg width="62" height="34" viewBox="0 0 82 40" fill="none" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeWidth="6.2"
        d="M4 34 13 6H15L21 28 34 6H36L42 34H44L55 12 60 34H62L73 5"
      />
      <circle className="markDot" cx="77" cy="32" r="4" />
    </svg>
  );
}
