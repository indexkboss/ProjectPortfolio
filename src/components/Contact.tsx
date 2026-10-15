import { profile } from '../data';
import { ArrowUpRight, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contact"
      className="grain relative overflow-hidden px-6 py-24 md:px-10 md:py-40"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[160px]" />
      </div>

      <div className="mx-auto max-w-[1400px]">
        <div className="reveal text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
            Let's work together
          </span>
          <h2 className="mx-auto mt-6 max-w-4xl font-serif text-6xl leading-[0.95] tracking-tightest text-fg md:text-[9vw]">
            Have an idea?
            <br />
            <span className="italic text-accent">Let's build it.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-md text-muted">
          Whether it's an AI-powered solution, a data-driven idea, or even a fun project, let's bring it to life.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-fg px-7 py-4 text-base font-medium text-bg transition-all duration-300 hover:bg-accent hover:text-accent-contrast"
          >
            <Mail className="h-5 w-5" />
            {profile.email}
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Socials */}
        <div className="reveal mt-20 flex flex-wrap items-center justify-center gap-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              {s.label}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
