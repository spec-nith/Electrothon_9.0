"use client";

import { useState, type FormEvent } from "react";
import { Cinzel } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import styles from "./ContactFooter.module.css";

const cinzel = Cinzel({ subsets: ["latin"], weight: "700", display: "swap" });
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const RESOURCES_LINKS = [
  { label: "SPEC NITH", href: "https://spec.nith.ac.in/", external: true },
  {
    label: "Code of Conduct",
    href: "https://electrothon-9-0-codeofconduct.vercel.app/",
    external: true,
  },
  { label: "MLH Code of Conduct", href: "#", external: false },
  { label: "Hacker Guide", href: "#", external: false },
];

const ADDRESS_LINKS = [
  { label: "NIT Hamirpur", href: "#" },
  { label: "Hamirpur, Himachal Pradesh", href: "#" },
  { label: "India - 177005", href: "#" },
  { label: "Venue Guide", href: "#" },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.socialIcon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="-1.2 -1.2 26.4 26.4"
      className={styles.socialIcon}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}

function XTwitterIcon() {
  return (
    <svg
      viewBox="-1 -1 26 26"
      className={styles.socialIcon}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className={styles.socialIcon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="1 1 22 22" className={styles.socialIcon} aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"
      />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/spec-nith/",
    icon: GitHubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/s-p-e-c-nith/",
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/SPEC__NITH",
    icon: XTwitterIcon,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/s.p.e.c_nith/",
    icon: InstagramIcon,
    external: true,
  },
  {
    label: "Email SPEC NITH",
    href: "mailto:community.spec@gmail.com",
    icon: MailIcon,
    external: false,
  },
];

export default function ContactFooter() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitted(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill out your name, email, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      };

      // TODO: Integrate contact form API endpoint here
      console.log("Contact form submission:", payload);
      await new Promise((resolve) => setTimeout(resolve, 600));

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={styles.section}
      style={{ backgroundImage: `url("${basePath}/images/foot.webp")` }}
    >
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.contactBlock}>
          <h2 id="contact-heading" className={styles.mainTitle}>
            LET&apos;S TALK ABOUT EVERYTHING!
          </h2>

          <div className={styles.formLayout}>
            <div className={styles.card}>
              <h3
                className={styles.cardTitle}
                style={{ fontFamily: cinzel.style.fontFamily, fontWeight: 700 }}
              >
                Contact Us
              </h3>

              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className={styles.input}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-email" className={styles.label}>
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className={styles.input}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-message" className={styles.label}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className={styles.textarea}
                  />
                </div>

                {error && (
                  <p className={styles.feedbackError} role="alert">
                    {error}
                  </p>
                )}

                {submitted && (
                  <p className={styles.feedbackSuccess} role="status">
                    Thank you! Your message has been received.
                  </p>
                )}

                <div className={styles.submitWrap}>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={styles.submitBtn}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className={styles.footerGrid}>
            <div className={styles.brandCol}>
              <Link
                href="#"
                className={styles.brandLink}
                aria-label="SPEC NITH"
              >
                <Image
                  src="/images/spec-logo.png"
                  alt="SPEC NITH"
                  width={662}
                  height={373}
                  className={styles.brandLogo}
                />
              </Link>
            </div>

            <div className={styles.footerCol}>
              <h3 className={styles.footerHeading}>RESOURCES</h3>
              <ul className={styles.linkList}>
                {RESOURCES_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.footerLink}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className={styles.footerLink}>
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h3 className={styles.footerHeading}>ADDRESS</h3>
              <ul className={styles.linkList}>
                {ADDRESS_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={styles.footerLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h3 className={styles.footerHeading}>CONNECT</h3>
              <div className={styles.socialRow}>
                {SOCIAL_LINKS.map(({ label, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className={styles.socialLink}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
              <a
                href="https://electrothon-8-0.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.electrothonBtn}
              >
                ELECTROTHON 8.0
              </a>
            </div>
          </div>

          <p className={styles.copyright}>
            &copy; 2026, SPEC NITH. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
}
