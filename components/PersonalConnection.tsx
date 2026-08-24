import Image from 'next/image';
import { agent } from '@/lib/agent';
import SocialLinks from './SocialLinks';
import RidgeLine from './RidgeLine';

export default function PersonalConnection() {
  return (
    <section className="relative bg-ivory px-5 py-20 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 -translate-y-1/2 opacity-60">
        <RidgeLine className="h-full w-full" color="#E4D5BE" opacity={0.9} />
      </div>
      <div className="mx-auto grid max-w-content grid-cols-1 items-end gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Portrait — shown as a full cutout against the page's own ivory
            background rather than boxed into a generic circular avatar,
            so the professional photo reads as-is, full-length. */}
        <div className="relative mx-auto flex justify-center lg:justify-start">
          <div className="relative h-[400px] w-[280px] sm:h-[540px] sm:w-[380px]">
            <Image
              src="/images/agent-headshot.jpg"
              alt={`${agent.name}, ${agent.title} — professional portrait`}
              fill
              sizes="(min-width: 1024px) 380px, 300px"
              className="object-contain object-bottom"
              priority={false}
            />
          </div>
          {/* Soft grounding shadow beneath the cutout for depth */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-1/2 h-6 w-40 -translate-x-1/2 rounded-full bg-charcoal/10 blur-xl sm:w-56"
          />
        </div>

        <div className="text-center lg:text-left">
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-champagne-dark">
            A Personal Approach
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-medium text-charcoal sm:text-4xl">
            Real Estate Should Feel Personal
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-graphite lg:mx-0">
            Buying or selling a home is a major decision. My goal is to keep
            the process clear, responsive, and straightforward — helping you
            make confident decisions in the Las Vegas market, whatever stage
            you&rsquo;re at.
          </p>

          <div className="mt-7 inline-block text-left">
            <p className="font-display text-xl text-charcoal">{agent.name}</p>
            <p className="text-[15px] text-graphite">{agent.title}</p>
            <p className="text-[15px] text-graphite">{agent.brokerage}</p>
            <p className="text-[15px] text-graphite">{agent.licenseLine}</p>

            <div className="mt-4 space-y-1.5 text-[15px]">
              <a
                href={agent.phoneHref}
                className="block text-champagne-dark underline decoration-champagne/30 underline-offset-4 hover:text-charcoal"
              >
                {agent.phone}
              </a>
              <a
                href={agent.emailHref}
                className="block break-all text-champagne-dark underline decoration-champagne/30 underline-offset-4 hover:text-charcoal"
              >
                {agent.email}
              </a>
            </div>

            <SocialLinks
              className="mt-5 flex gap-4 text-graphite"
              iconClassName="flex h-9 w-9 items-center justify-center rounded-full border border-sand transition-colors hover:border-champagne hover:text-champagne-dark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
