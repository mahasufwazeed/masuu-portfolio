import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/archivo/wdth.css";
import "./styles/base.css";
import "./styles/stage.css";
import "./styles/sections.css";
import "./styles/circuit.css";
import "./styles/preview.css";
import Header from "./components/Header";
import { github, leetcode, linkedin, resume, site } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Mohamed Mahasuf Wazeed" },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Mohamed Mahasuf Wazeed beside a portrait made of blue points of light",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#070b18" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: site.url + "/profile.jpg",
  jobTitle: "Full-stack developer",
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Vels Institute of Science, Technology & Advanced Studies",
  },
  sameAs: [github, linkedin, leetcode],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.classList.add('light')}catch{}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <footer className="siteFooter onCobalt">
          <div className="wrap">
            <span>© 2026 {site.name}</span>
            <a href={resume}>Résumé (PDF)</a>
            <a href={github + "/masuu-portfolio"}>Source code</a>
            <Link href="/#main">Back to the start</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
