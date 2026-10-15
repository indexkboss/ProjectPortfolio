import { Link } from 'react-router-dom';
import { projects } from '../data';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <Link
      to="/projects"
      className="reveal group relative block overflow-hidden rounded-2xl border border-line bg-elev"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-elev via-bg-elev/30 to-transparent" />
        <span className="absolute left-5 top-5 font-mono text-xs text-fg-muted">
          {String(projects.indexOf(project) + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
        <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-base/60 text-base backdrop-blur">
          {/* {project.icon} */}
          {project.id === 'sentiment-analysis' ? (
  <img src={project.icon} alt="" className="h-5 w-5 object-contain" />
) : (
  project.icon
)}
        </span>
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="font-serif text-2xl tracking-tight text-fg md:text-3xl">
          {project.title}
        </h3>
        <p className="text-sm text-muted">{project.tagline}</p>
      </div>
      <span
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ backgroundColor: project.accent }}
      />
    </Link>
  );
}

export default function Projects() {
  const featured = projects.slice(0, 4);

  return (
    <section id="work" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="reveal mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              Selected work · {projects.length} projects
            </span>
            <h2 className="mt-4 font-serif text-5xl leading-[0.95] tracking-tightest text-fg md:text-7xl">
              Creations
            </h2>
            <p className="mt-4 max-w-md text-sm text-subtle">
              A taste of what I build when I should be studying. The full
              collection lives on the projects page.
            </p>
          </div>
          <Link
            to="/projects"
            className="group flex items-center gap-2 self-start text-sm text-muted transition-colors duration-300 hover:text-accent md:self-auto"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm text-fg transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Explore all {projects.length} projects
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
