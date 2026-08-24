import Image from 'next/image';
import LeadForm from './LeadForm';
import RidgeLine from './RidgeLine';
import AgentIdentityStrip from './AgentIdentityStrip';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal">
      <div className="relative grid min-h-[100svh] grid-cols-1 lg:min-h-[92vh] lg:grid-cols-2">
        {/* Left: message + form */}
        <div className="relative z-10 flex flex-col justify-center px-5 pb-10 pt-28 sm:px-8 sm:pt-32 lg:px-14 lg:py-24 xl:px-20">
          <p className="animate-fadeIn text-[13px] font-medium uppercase tracking-[0.22em] text-champagne-light">
            Las Vegas Real Estate
          </p>
          <h1 className="mt-4 max-w-xl text-balance font-display text-[2.5rem] font-medium leading-[1.08] text-ivory sm:text-5xl lg:text-[3.15rem]">
            Buying. Selling. Relocating.
          </h1>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-ivory/75 sm:text-[17px]">
            Whether you&rsquo;re buying your next home, considering selling, or
            planning a move to Las Vegas, get direct, personalized guidance
            without the pressure.
          </p>

          <div className="mt-8 max-w-md">
            <LeadForm id="hero" variant="onImage" ctaLabel="Let's Talk" />
          </div>

          <div className="mt-8 max-w-md border-t border-ivory/10 pt-5">
            <AgentIdentityStrip />
          </div>
        </div>

        {/* Right: lifestyle image */}
        <div className="relative min-h-[38vh] lg:min-h-full">
          <Image
            src="/images/hero-home.jpg"
            alt="Placeholder — replace with hero property photography representative of Las Vegas homes"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-charcoal/40 lg:via-transparent lg:to-transparent" />
        </div>
      </div>

      {/* Signature ridge-line, tracing the skyline where the two panels meet */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-70 sm:h-20">
        <RidgeLine className="h-full w-full" color="#CBAA76" opacity={0.55} />
      </div>
    </section>
  );
}
