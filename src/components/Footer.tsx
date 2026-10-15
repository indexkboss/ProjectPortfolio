import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { profile } from '../data';

export default function Footer() {
  const { pathname } = useLocation();
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => {
      const t = new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Africa/Casablanca',
      });
      setTime(t);
    };
    tick();
    const id = setInterval(tick, 1000 * 30);
    return () => clearInterval(id);
  }, []);

  const backHome = pathname !== '/';

  return (
    <footer className="border-t border-line px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 text-xs text-subtle md:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-accent" />
          <span className="font-mono uppercase tracking-wider">
            {profile.location} · {time || '--:--'}
          </span>
        </div>
        <div className="font-mono uppercase tracking-wider">
          © {new Date().getFullYear()} {profile.name}. Built with care.
        </div>
        {backHome ? (
          <Link
            to="/"
            className="font-mono uppercase tracking-wider transition-colors hover:text-accent"
          >
            Back home ↑
          </Link>
        ) : (
          <a
            href="#top"
            className="font-mono uppercase tracking-wider transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        )}
      </div>
    </footer>
  );
}
