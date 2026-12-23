import type { Metadata } from "next";
import Link from "next/link";
import Car from "./components/Car";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap lost">
      <svg viewBox="0 0 800 260" aria-hidden="true">
        <g fill="none">
          <path className="verge" d="M-20 70H360C520 70 560 -20 640 -60" strokeWidth="60" />
          <path d="M-20 70H360C520 70 560 -20 640 -60" stroke="#edf4ff" strokeWidth="46" />
          <path d="M-20 70H360C520 70 560 -20 640 -60" stroke="#e64950" strokeWidth="46" strokeDasharray="12 12" />
          <path d="M-20 70H360C520 70 560 -20 640 -60" stroke="#232d42" strokeWidth="38" />
          <path className="skid" d="M330 62C430 66 520 120 600 176M330 78C420 84 505 138 584 196" strokeWidth="5" />
        </g>
        <g transform="translate(628 200) rotate(52)">
          <Car />
        </g>
      </svg>
      <h1>This page left the track</h1>
      <p>The address may have changed, or it never existed.</p>
      <div className="actions">
        <Link className="button primary" href="/">
          Go to the home page
        </Link>
        <Link className="button" href="/#work">
          See all projects
        </Link>
      </div>
    </div>
  );
}
