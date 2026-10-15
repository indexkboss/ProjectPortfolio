import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, type Project } from '../data';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';

// type Category = 'all' | 'dev' | 'data' | 'ai' | 'mobile';


type Category =
  | 'all'
  | 'dev'
  | 'data'
  | 'ai'
  | 'mobile'
  | 'LLM'
  | 'NLP'
  | 'computer-vision'
  | 'speech-processing'
  | 'web'
  | 'backend'
  | 'data-visualization';

const categories: { key: Category; label: string; icon: string }[] = [
  { key: 'all', label: 'All', icon: '✦' },
  { key: 'dev', label: 'Development', icon: '💻' },
  { key: 'data', label: 'Data Science', icon: '📊' },
  { key: 'ai', label: 'AI & ML', icon: '🤖' },
  { key: 'mobile', label: 'Mobile', icon: '📱' },
  { key: 'LLM', label: 'LLM', icon: '🧠' },
  { key: 'NLP', label: 'NLP', icon: '💬' },
  { key: 'computer-vision', label: 'Computer Vision', icon: '👁️' },
  { key: 'speech-processing', label: 'Speech Processing', icon: '🎙️' },
  { key: 'web', label: 'Web', icon: '🌐' },
  { key: 'backend', label: 'Backend', icon: '⚙️' },
  { key: 'data-visualization', label: 'Data Visualization', icon: '📈' },
];

type ProjectCategory = Exclude<Category, 'all'>;

const categoryLabels: Record<ProjectCategory, string> = {
  dev: 'Development',
  data: 'Data Science',
  ai: 'AI & ML',
  mobile: 'Mobile',
  LLM: 'LLM',
  NLP: 'NLP',
  'computer-vision': 'Computer Vision',
  'speech-processing': 'Speech Processing',
  web: 'Web',
  backend: 'Backend',
  'data-visualization': 'Data Visualization',
};



// ****************************************

// const categories: { key: Category; label: string; icon: string }[] = [
//   { key: 'all', label: 'All', icon: '✦' },
//   { key: 'dev', label: 'Development', icon: '💻' },
//   { key: 'data', label: 'Data Science', icon: '📊' },
//   { key: 'ai', label: 'AI & ML', icon: '🤖' },
//   { key: 'mobile', label: 'Mobile', icon: '📱' },
// ];

// type ProjectCategory = Exclude<Category, 'all'>;

// const categoryLabels: Record<ProjectCategory, string> = {
//   dev: 'Development',
//   data: 'Data Science',
//   ai: 'AI & ML',
//   mobile: 'Mobile',
// };

function ProjectCard({ project }: { project: Project }) {
  const [hover, setHover] = useState(false);

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="reveal group relative block overflow-hidden rounded-2xl border border-line bg-elev"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={`h-full w-full object-cover transition-all duration-700 ${
            hover ? 'scale-[1.06]' : 'scale-100'
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-bg-elev via-bg-elev/20 to-transparent" />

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

        <div
          className={`absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-contrast transition-all duration-500 ${
            hover ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <ArrowUpRight className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-col gap-3 p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-serif text-2xl tracking-tight text-fg md:text-3xl">
            {project.title}
          </h3>

          <div className="flex flex-wrap gap-1.5">
            {project.categories.map((category) => (
              <span
                key={category}
                className="shrink-0 text-xs uppercase tracking-wider text-subtle"
              >
                {categoryLabels[category]}
              </span>
            ))}
          </div>
        </div>

        <p className="text-sm text-muted">{project.description}</p>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-md border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-subtle"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <span
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ backgroundColor: project.accent }}
      />
    </a>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Category>('all');

  const filtered = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((project) =>
            project.categories.includes(filter),
          ),
    [filter],
  );

  // const counts = useMemo(() => {
  //   const map: Record<Category, number> = {
  //     all: projects.length,
  //     dev: 0,
  //     data: 0,
  //     ai: 0,
  //     mobile: 0,
  // //   };

  //   for (const project of projects) {
  //     for (const category of project.categories) {
  //       map[category]++;
  //     }
  //   }
  //   return map;
  // }, []);

  
const counts = useMemo(() => {
  const map: Record<Category, number> = {
    all: projects.length,
    dev: 0,
    data: 0,
    ai: 0,
    mobile: 0,
    LLM: 0,
    NLP: 0,
    'computer-vision': 0,
    'speech-processing': 0,
    web: 0,
    backend: 0,
    'data-visualization': 0,
  };

  for (const project of projects) {
    for (const category of project.categories) {
      map[category]++;
    }
  }

  return map;
}, []);


  return (
    // <div className="px-6 pb-24 pt-32 md:px-10 md:pb-32 md:pt-40">
<div className="px-6 pb-24 pt-8 md:px-10 md:pb-32 md:pt-10">
      <div className="mx-auto max-w-[1400px]">
        {/* Hero header */}
        <header className="reveal mb-16">
          <h1 className="font-serif text-7xl leading-[0.9] tracking-tightest text-fg md:text-[12vw]">
            Creations
          </h1>

          <p className="mt-6 font-serif text-2xl italic text-accent md:text-3xl">
            「 creation is the language of the soul 」
          </p>

          <p className="mt-8 max-w-2xl text-lg text-muted">
            {projects.length} projects spanning AI, data engineering, and software development. 
            <br/>Each reflects a different challenge, a new skill, and a practical approach 
            to solving problems. 
            <br/>Explore by category to judge my range, or scroll through
            everything and pretend you're not impressed.
          </p>
        </header>

        {/* Filters */}
        <div className="reveal mb-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-6">
          {categories.map((category, index) => (
            <span key={category.key} className="flex items-center gap-6">
              <button
                onClick={() => setFilter(category.key)}
                aria-pressed={filter === category.key}
                className={`text-sm transition-colors duration-300 ${
                  filter === category.key
                    ? 'font-medium text-fg'
                    : 'text-subtle hover:text-accent'
                }`}
              >
                {category.label}
                <sup className="ml-1 font-mono text-[9px] opacity-50">
                  {counts[category.key]}
                </sup>
              </button>

              {index < categories.length - 1 && (
                <span className="text-line-strong">/</span>
              )}
            </span>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center font-serif text-2xl text-subtle">
            No projects in this category (yet)
          </p>
        )}

        {/* Footer note */}
        <div className="reveal mt-20 border-t border-line pt-10 text-center">
          <p className="font-serif text-2xl italic text-subtle">
            「 more coming soon, probably 」
          </p>

          <Link
            to="/"
            className="group mt-6 inline-flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
