import LeadForm from './LeadForm';

export default function SecondCTA() {
  return (
    <section id="contact" className="bg-ivory-warm px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-content grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-champagne-dark">
            Get In Touch
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-medium text-charcoal sm:text-4xl">
            Ready to Talk About Your Real Estate Goals?
          </h2>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-graphite">
            Whether you&rsquo;re buying, selling, relocating, or simply
            researching your options, send me your information and I&rsquo;ll
            personally reach out.
          </p>
        </div>

        <div className="mx-auto w-full max-w-md">
          <LeadForm id="footer" variant="onCard" ctaLabel="Contact Me" />
        </div>
      </div>
    </section>
  );
}
