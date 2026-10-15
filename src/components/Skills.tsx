import { skillGroups, certifications } from '../data';
import { Award, ExternalLink } from 'lucide-react';

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-line px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="reveal mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              Skills & Technologies
            </span>
            <h2 className="mt-4 font-serif text-5xl leading-[0.95] tracking-tightest text-fg md:text-7xl">
              Toolkit
            </h2>
          </div>
          <p className="max-w-sm text-sm text-subtle">
            The tools and technologies I use to build AI and Big Data solutions.
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <div
              key={group.title}
              className="reveal bg-base p-8 transition-colors duration-500 hover:bg-elev"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <h3 className="font-serif text-2xl text-fg">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line-strong px-3 py-1.5 text-sm text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="reveal mt-16">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-subtle">
            <Award className="h-4 w-4" />
            Certifications & Courses
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* {certifications.map((c, i) => (
              <a
                key={i}
                href={c.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 rounded-xl border border-line bg-elev p-5 transition-colors duration-300 hover:border-accent"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-fg group-hover:text-accent">
                    {c.title}
                  </h4>
                  <div className="mt-1 text-xs text-subtle">
                    {c.issuer} · {c.date}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {c.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-subtle transition-colors duration-300 group-hover:text-accent" />
              </a>
            ))} */}
            
{certifications.map((c) => (
  <a
    key={c.title}
    href={c.verifyUrl}
    target="_blank"
    rel="noreferrer"
    className="group flex items-start justify-between gap-4 rounded-xl border border-line bg-elev p-5 transition-colors duration-300 hover:border-accent"
  >
    <div className="flex min-w-0 flex-1 items-start gap-4">
      <img
        src={c.image}
        alt={`${c.title} certificate`}
        loading="lazy"
        decoding="async"
        className="h-20 w-20 shrink-0 rounded-lg border border-line bg-base object-contain p-1"
      />

      <div className="min-w-0 flex-1">
        <h4 className="font-medium text-fg group-hover:text-accent">
          {c.title}
        </h4>

        <div className="mt-1 text-xs text-subtle">
          {c.issuer} · {c.date}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {c.skills.map((s) => (
            <span
              key={s}
              className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>

    <ExternalLink className="h-4 w-4 shrink-0 text-subtle transition-colors duration-300 group-hover:text-accent" />
  </a>
))}

          </div>
        </div>
      </div>
    </section>
  );
}
