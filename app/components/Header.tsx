"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Mark } from "./icons";

const sections = [
  ["work", "Work"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["about", "About"],
];

export default function Header() {
  const [open, setOpen] = useState(false),
    [here, setHere] = useState(""),
    path = usePathname();
  useEffect(() => {
    if (path !== "/") {
      setHere(path.startsWith("/work/") ? "work" : "");
      return;
    }
    const update = () =>
      setHere(
        [...sections.map(([id]) => id), "contact"].findLast(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) <
            innerHeight * 0.45,
        ) ?? "",
      );
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [path]);

  return (
    <header
      className="siteHeader onStage"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap">
        <Link className="mark" href="/" aria-label="Mahasuf, home" onClick={() => setOpen(false)}>
          <Mark />
        </Link>
        <nav id="site-nav" aria-label="Main" className={open ? "isOpen" : ""}>
          {sections.map(([id, name]) => (
            <Link
              key={id}
              href={"/#" + id}
              aria-current={here === id ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </Link>
          ))}
        </nav>
        <div className="headerEnd">
          <button
            type="button"
            className="iconButton theme"
            aria-label="Switch between dark and light"
            onClick={() => {
              const light = document.documentElement.classList.toggle("light");
              try {
                localStorage.theme = light ? "light" : "dark";
              } catch {}
            }}
          >
            <Sun size={20} />
            <Moon size={20} />
          </button>
          <Link className="button small" href="/#contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <button
            type="button"
            className="iconButton menu"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className="kerb" aria-hidden="true" />
    </header>
  );
}
