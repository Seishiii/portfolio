import type { Metadata } from "next";

import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope } from "react-icons/fa";

import { contactInfo } from "@/data/contact";
// import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with me for opportunities, collaborations, or inquiries.",
};

const socialIcons = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Facebook: FaFacebook,
};

export default function ContactPage() {
  return (
    <section className="site-container py-16 sm:py-20 md:py-24">
      {/* Page Introduction */}
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs font-bold tracking-[2px] text-accent">
          GET IN TOUCH
        </p>

        <h1 className="mb-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Let&apos;s Connect<span className="text-accent">.</span>
        </h1>

        <p className="text-base leading-relaxed text-muted sm:text-lg">
          Have a project in mind, an opportunity, or simply want to connect?
          Feel free to send me a message. I&apos;d be happy to hear from you!
        </p>
      </div>

      {/* Contact Content */}
      {/* <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"> */}
      <div className="max-w-2xl">
        {/* Contact Information */}
        <section className="space-y-8">
          <div>
            <h2 className="mb-3 text-2xl font-bold">Contact Information</h2>

            <p className="text-sm leading-relaxed text-muted">
              You can reach me through email or connect with me on my social
              media profiles.
            </p>
          </div>

          {/* Email */}
          <a
            href={`mailto:${contactInfo.email}`}
            className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-surface-hover text-accent">
              <FaEnvelope size={20} />
            </span>

            <div className="min-w-0">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">
                Email
              </p>

              <p className="break-all text-sm font-semibold transition-colors group-hover:text-accent">
                {contactInfo.email}
              </p>
            </div>
          </a>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">
              Find Me Online
            </h3>

            <div className="space-y-3">
              {contactInfo.socialLinks.map((social) => {
                const Icon =
                  socialIcons[social.name as keyof typeof socialIcons];

                if (!Icon) return null;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface-hover text-foreground transition-colors group-hover:text-accent">
                      <Icon size={20} />
                    </span>

                    <div>
                      <p className="font-semibold">{social.name}</p>

                      <p className="text-xs text-muted">{social.username}</p>
                    </div>

                    <span className="ml-auto text-muted transition-colors group-hover:text-accent">
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Availability Message */}
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="size-2 rounded-full bg-green-500" />

              <h3 className="text-sm font-bold">Open to Opportunities</h3>
            </div>

            <p className="text-sm leading-relaxed text-muted">
              I&apos;m interested in connecting with people, exploring
              development opportunities, and working on meaningful projects.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        {/* <section className="rounded-xl border border-border bg-surface p-5 sm:p-8">
          <div className="mb-8">
            <p className="mb-2 text-xs font-bold tracking-[2px] text-accent">
              SEND A MESSAGE
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">Get in Touch</h2>

            <p className="mt-3 text-sm text-muted">
              Fill out the form below and I&apos;ll get back to you as soon as
              possible.
            </p>
          </div>

          <ContactForm />
        </section> */}
      </div>
    </section>
  );
}
