import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Adds the `is-visible` class to any element with the `reveal` class
 * once it scrolls into view. Elements added later (e.g. after a filter
 * change) are picked up automatically through a MutationObserver.
 */
export function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seen = new WeakSet<Element>();

    if (!('IntersectionObserver' in window)) {
      document
        .querySelectorAll<HTMLElement>('.reveal')
        .forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );

    const watch = (el: Element) => {
      if (seen.has(el) || el.classList.contains('is-visible')) return;
      seen.add(el);
      io.observe(el);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element && root.classList.contains('reveal')) watch(root);
      root.querySelectorAll('.reveal').forEach(watch);
    };

    scan(document);

    const mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) scan(node as Element);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
}
