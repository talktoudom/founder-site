"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Website inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="py-section-gap-md">
      <Container>
        <div className="grid gap-20 md:grid-cols-2">
          <div>
            <h2 className="mb-8 font-geist text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Get In Touch
            </h2>
            <p className="mb-12 font-inter text-body-lg text-on-surface-variant">
              Whether you have a specific project in mind or just want to
              connect, I&apos;d love to hear from you.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted">
                  <Mail className="text-primary" size={20} aria-hidden="true" />
                </div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-geist text-headline-md text-on-surface transition-colors hover:text-primary"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="font-geist text-label-sm uppercase tracking-wider text-on-surface-variant"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    className="h-14 w-full border-none bg-surface-muted px-4 focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="font-geist text-label-sm uppercase tracking-wider text-on-surface-variant"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="email@example.com"
                    className="h-14 w-full border-none bg-surface-muted px-4 focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="font-geist text-label-sm uppercase tracking-wider text-on-surface-variant"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="How can I help you?"
                  className="w-full border-none bg-surface-muted p-4 focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                className="h-14 w-full bg-on-surface font-geist text-label-sm uppercase tracking-widest text-white transition-all hover:brightness-90"
              >
                Send Message
              </button>

              <p role="status" className="font-inter text-body-md text-on-surface-variant">
                {status === "sent"
                  ? "Opening your email client to send this message…"
                  : ""}
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
