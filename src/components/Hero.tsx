
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../data';
import profilePic from '../assets/profile-pic.webp';
import { ArrowUpRight, ArrowRight } from 'lucide-react';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const current = profile.roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && typed.length < current.length) {
      timeout = setTimeout(
        () => setTyped(current.slice(0, typed.length + 1)),
        75
      );
    } else if (!deleting && typed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && typed.length > 0) {
      timeout = setTimeout(
        () => setTyped(current.slice(0, typed.length - 1)),
        35
      );
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % profile.roles.length);
    }

    return () => clearTimeout(timeout);
  }, [typed, deleting, roleIdx]);

  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 py-20 sm:px-8 sm:py-16 lg:px-12"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-accent/15 blur-[110px]" />
        <div className="absolute -right-32 top-1/3 h-72 w-72 rounded-full bg-accent-2/10 blur-[110px]" />
        <div className="absolute bottom-0 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        {/* Top metadata */}
        <div
          className={`flex items-center justify-between gap-3 transition-all duration-700 ${
            mounted
              ? 'translate-y-0 opacity-100'
              : 'translate-y-3 opacity-0'
          }`}
        >
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.15em] text-subtle sm:text-[10px] sm:tracking-[0.18em]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Open to internships · March 2027
          </div>

          <span className="text-right text-[9px] uppercase tracking-[0.15em] text-subtle sm:text-[10px] sm:tracking-[0.18em]">
            {profile.location}
          </span>
        </div>

        {/* Name and image side by side */}
        <div
          className={`mt-8 grid grid-cols-[minmax(0,1fr)_110px] items-center gap-4 transition-all duration-1000 sm:mt-10 sm:grid-cols-[minmax(0,1fr)_180px] sm:gap-8 md:grid-cols-[minmax(0,1fr)_230px] md:gap-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16 ${
            mounted
              ? 'translate-y-0 opacity-100'
              : 'translate-y-5 opacity-0'
          }`}
        >
          {/* Left: Name and description */}
          <div className="min-w-0">
            {/* <p className="mb-3 text-[9px] uppercase tracking-[0.16em] text-subtle sm:mb-4 sm:text-xs sm:tracking-[0.22em]">
              AI & Data Engineering
            </p> */}

            <h1 className="font-serif text-[12.5vw] leading-[0.86] tracking-tightest text-fg sm:text-7xl md:text-[7.5vw] lg:text-[7rem]">
              BOSSONY
              <br />
              <span className="text-accent">Khadija</span>
            </h1>

            <p className="mt-4 max-w-md text-xs leading-5 text-muted sm:mt-5 sm:text-sm sm:leading-6">
              Engineering student specializing in{' '}
              <span className="text-fg">AI and Big Data</span>,
              passionate about building intelligent, data-driven solutions.
            </p>

            {/* Animated role */}
            <div className="mt-4 sm:mt-5">
              <p className="text-[9px] uppercase tracking-[0.18em] text-subtle sm:text-[10px] sm:tracking-[0.2em]">
                Currently focused on
              </p>

              <div className="mt-1 min-h-7 font-serif text-lg text-accent sm:text-2xl">
                {typed}
                <span className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.1em] animate-pulse bg-accent align-middle" />
              </div>
            </div>
          </div>


{/* Right: Portrait + buttons */}
<div className="relative w-full -translate-y-4 sm:-translate-y-6">
  {/* <div className="absolute -inset-2 rounded-2xl border border-accent/25" /> */}

  <div className="relative overflow-hidden rounded-xl border border-line">
    <img
      src={profilePic}
      alt={`Portrait of ${profile.name}`}
      width={337}
      height={398}
      decoding="async"
      className="h-48 w-full object-cover object-top grayscale transition-all duration-700 hover:grayscale-0 sm:h-56 md:h-64"
    />
  </div>

  <span className="absolute -bottom-2 -right-2 h-5 w-5 rounded-full border-4 border-bg bg-accent" />

  {/* Buttons directly below the image */}
  <div
    className={`mt-3 flex flex-wrap justify-center gap-2 transition-all delay-200 duration-700 sm:mt-4 sm:gap-3 ${
      mounted ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
    }`}
  >
    <Link
      to="/projects"
      className="group flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-2 text-[10px] text-fg transition-colors duration-300 hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
    >
      View my work
      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>

    <Link
      to="/contact"
      className="group flex items-center gap-1.5 rounded-full bg-fg px-3 py-2 text-[10px] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-contrast sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs"
    >
      Let's talk
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  </div>
</div>

</div>


        {/* Footer */}
        <div className="mt-5 text-right sm:mt-6">
          <span className="text-[9px] uppercase tracking-[0.18em] text-subtle sm:text-[10px] sm:tracking-[0.2em]">
            Machine Learning · Data · AI
          </span>
        </div>
      </div>
    </section>
  );
}
