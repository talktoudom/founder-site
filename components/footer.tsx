import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

const footerLinks = [
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "X", href: siteConfig.social.x },
  { label: "GitHub", href: siteConfig.social.github },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border-subtle bg-surface-container-lowest py-section-gap-md">
      <Container className="flex flex-col items-center justify-between gap-stack-md md:flex-row">
        <div className="font-geist text-headline-md font-bold text-on-surface">
          {siteConfig.name}
        </div>
        <nav aria-label="Social links" className="flex gap-8">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-geist text-label-sm uppercase tracking-widest text-on-surface-variant transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <p className="font-geist text-label-sm uppercase tracking-widest text-on-surface-variant">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
