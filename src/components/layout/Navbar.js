"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { personal } from "@/data/personal";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!onHome) return;
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight" aria-label={`${personal.name} – home`}>
          {personal.brand}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.id}>
                <Link
                  href={l.id === "home" ? "/" : `/#${l.id}`}
                  aria-current={onHome && active === l.id ? "true" : undefined}
                  className={`rounded px-3 py-2 text-sm transition-colors ${onHome && active === l.id ? "text-accent font-medium" : "text-muted hover:text-ink"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button href={personal.cvUrl} download variant="secondary" className="hidden sm:inline-flex">Download CV</Button>
          <button
            type="button"
            className="rounded-md border border-line p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-paper lg:hidden">
          <Container className="py-3">
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.id}>
                  <Link href={l.id === "home" ? "/" : `/#${l.id}`} onClick={() => setOpen(false)} className="block py-3 text-base">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href={personal.cvUrl} download variant="secondary" className="mt-2 w-full sm:hidden">Download CV</Button>
          </Container>
        </nav>
      )}
    </header>
  );
}
