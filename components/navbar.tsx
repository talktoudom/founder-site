"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { navLinks, siteConfig } from "@/lib/site-config";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);

      let current = "";
      for (const section of sections) {
        if (window.scrollY >= section.offsetTop - 150) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-border-subtle bg-background transition-shadow ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <a
          href="#"
          className="font-geist text-headline-md font-semibold tracking-tight text-on-surface"
        >
          {siteConfig.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`font-inter text-body-md transition-colors hover:text-primary ${
                  isActive
                    ? "border-b-2 border-primary pb-1 font-semibold text-primary"
                    : "text-on-surface-variant"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="rounded bg-primary px-6 py-2 font-geist text-label-sm uppercase tracking-widest text-on-primary transition-all hover:brightness-90"
        >
          Connect
        </a>
      </Container>
    </header>
  );
}
