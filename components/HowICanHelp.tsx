const paths = [
  {
    title: 'Buying',
    description: 'Find the right home and understand the process from search through closing.',
    icon: (
      <path
        d="M4 12L12 5l8 7M6 10.5V19a1 1 0 0 0 1 1h3.5v-5h3v5H17a1 1 0 0 0 1-1v-8.5"
        stroke="#8C6E3F"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: 'Selling',
    description: 'Understand your property\'s market position and build a strategy around your goals.',
    icon: (
      <>
        <path d="M4 19h16" stroke="#8C6E3F" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M6 19V9.5l6-4 6 4V19"
          stroke="#8C6E3F"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.5 19v-4h5v4" stroke="#8C6E3F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 7.5l3-2.2" stroke="#8C6E3F" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'Relocating',
    description: 'Get local guidance on Las Vegas communities, homes, new construction, and lifestyle.',
    icon: (
      <>
        <path
          d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z"
          stroke="#8C6E3F"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.4" stroke="#8C6E3F" strokeWidth="1.6" />
      </>
    ),
  },
];

export default function HowICanHelp() {
  return (
    <section className="bg-ivory px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-content">
        <div className="max-w-xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-champagne-dark">
            How I Can Help
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-medium text-charcoal sm:text-4xl">
            Three ways to get started
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {paths.map((path) => (
            <div
              key={path.title}
              className="rounded-2xl border border-sand/60 bg-white p-7 shadow-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand-light">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  {path.icon}
                </svg>
              </div>
              <h3 className="mt-5 font-display text-xl text-charcoal">{path.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-graphite">{path.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
