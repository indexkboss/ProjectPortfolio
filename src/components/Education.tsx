
import { education } from '../data';
import { GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="education" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Education */}
          <div className="md:col-span-10 md:col-start-2 md:pl-0">
            <div className="reveal">
              <div className="education-title flex items-center gap-3 text-sm uppercase tracking-[0.25em] md:text-base">
<GraduationCap className="h-5 w-5" />
                  Education
              </div>
              <div className="mt-6 space-y-4">
                {education.map((e, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-baseline justify-between gap-2 border-l border-line-strong pl-5"
                  >
                    <div>
                      <h3 className="font-serif text-xl text-fg md:text-2xl">
                        {e.degree}
                      </h3>

                      <span className="text-sm text-subtle">
                        {e.school}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-xs text-subtle">
                        {e.period}
                      </span>

                      {e.status === 'current' && (
                        <span className="ml-2 rounded-full bg-accent/20 px-2 py-0.5 text-[10px] uppercase tracking-wider text-accent">
                          Current
                        </span>
                      )}
                    </div>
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
