import { experience } from '../data';
import profilePic from '../assets/profile-pic.webp';
import { Briefcase, MapPin } from 'lucide-react';

export default function Experience() {
  return (
    <section
      id="experience"
      className="px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-16">

          {/* Left: Portrait from Hero */}
          <div className="md:col-span-5">
            <div className="reveal mx-auto max-w-xs md:sticky md:top-28">
              {/* <div className="overflow-hidden rounded-2xl border border-line"> */}
              <div className="aspect-[4/5] w-full object-cover grayscale transition-all duration-700 hover:grayscale-0">
                <img
                  src={profilePic}
                  alt="Portrait"
                  width={337}
                  height={398}
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: Experience */}
          <div className="md:col-span-7">
            <div className="reveal">

              {/* Section heading */}
<div className="education-title flex items-center gap-3 text-sm uppercase tracking-[0.25em] md:text-base">
  <Briefcase className="h-5 w-5" />
  Experience
</div>

              {/* Experience entries */}
              <div className="mt-6 space-y-6">
                {experience.map((e) => (
                  <div
                    key={e.company}
                    className="group border-l border-line-strong pl-5 transition-colors duration-300 hover:border-accent"
                  >
                    {/* Company logo, role and period */}
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-4">
                        {e.logo && (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white p-2">
                            <img
                              src={e.logo}
                              alt={`${e.company} logo`}
                              className="h-full w-full object-contain"
                              loading="lazy"
                            />
                          </div>
                        )}

                        <div className="min-w-0">
                          <h3 className="font-serif text-lg text-fg transition-colors duration-300 group-hover:text-accent md:text-xl">
                            {e.role}
                          </h3>
                          <p className="mt-1 text-sm text-muted">
                            {e.company}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono text-xs text-subtle">
                        {e.period}
                      </span>
                    </div>

                    {/* Location */}
                    <div className="mt-4 flex items-center gap-2 text-xs text-subtle">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {e.location}
                    </div>

                    {/* Description
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {e.description}
                    </p> */}
                    
{/* Description */}
<ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
  {e.description.split('\n').filter(Boolean).map((point, index) => (
    <li key={index} className="flex items-start gap-3">
      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
      <span>{point.replace(/^•\s*/, '')}</span>
    </li>
  ))}
</ul>

                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
