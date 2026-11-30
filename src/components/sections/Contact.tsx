import type { ReactNode } from "react";
import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";
import { contactChannels } from "@/data/contact";

/** Minimal 18px line icons, drawn with the current text color. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const ICONS: Record<string, ReactNode> = {
  Email: (
    <Icon>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Icon>
  ),
  LinkedIn: (
    <Icon>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </Icon>
  ),
  GitHub: (
    <Icon>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </Icon>
  ),
};

/** Used if a channel is added to the data without a matching icon above. */
const FALLBACK_ICON = (
  <Icon>
    <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5" />
    <path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5" />
  </Icon>
);

export default function Contact() {
  // The button reuses the email address from the contact data, so the
  // address only ever lives in one place.
  const email = contactChannels.find((channel) => channel.label === "Email");

  return (
    <section id="contact" className="border-t border-border-subtle py-14 md:py-20 lg:py-32">
      <Container>
        <Reveal>
          <h2 className="font-mono text-sm uppercase tracking-[0.08em] text-text-tertiary">
            <span className="font-semibold text-accent">07</span> — Contact
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
            {/* Introduction + call to action */}
            <div>
              <h3 className="font-display text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.01em] text-text-primary md:text-[2.25rem]">
                Let&apos;s Connect
              </h3>

              <div className="mt-5 max-w-[520px] space-y-3 text-lg leading-[1.6] text-text-secondary">
                <p>
                  I&apos;m always open to AI/ML opportunities, software
                  development roles, and collaborations on meaningful technical
                  projects.
                </p>
                <p>
                  If you have an interesting idea or opportunity, feel free to
                  reach out. I&apos;d love to connect and discuss how we can
                  work together.
                </p>
              </div>

              {email && (
                <a
                  href={email.href}
                  className="group mt-8 inline-flex items-center gap-2 rounded-[6px] bg-accent px-7 py-3.5 font-medium text-bg-primary transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-accent-hover"
                >
                  Get In Touch
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                    className="transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              )}
            </div>

            {/* Contact methods */}
            <ul className="divide-y divide-border-subtle overflow-hidden rounded-md border border-border-subtle bg-bg-secondary">
              {contactChannels.map((channel) => {
                const external = channel.href.startsWith("http");
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-bg-tertiary"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-border-default text-text-secondary transition-colors duration-150 group-hover:border-accent group-hover:text-accent">
                        {ICONS[channel.label] ?? FALLBACK_ICON}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-xs uppercase tracking-[0.08em] text-text-tertiary">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block break-words font-mono text-[0.8125rem] text-text-secondary transition-colors duration-150 group-hover:text-accent">
                          {channel.value}
                        </span>
                      </span>

                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                        className="shrink-0 text-text-tertiary transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}