'use client';

import { useEffect, useState } from 'react';

export default function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.9);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-4 transition-all duration-300 lg:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
      aria-hidden={!visible}
    >
      <a
        href="#contact"
        className="flex w-full items-center justify-center rounded-xl bg-charcoal px-6 py-4 text-[15px] font-medium tracking-wide text-ivory shadow-soft"
      >
        Let&rsquo;s Talk Real Estate
      </a>
    </div>
  );
}
