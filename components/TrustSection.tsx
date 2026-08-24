import Image from 'next/image';
import RidgeLine from './RidgeLine';

const trustPoints = [
  'Las Vegas Market Knowledge',
  'Responsive Communication',
  'Buyer & Seller Representation',
  'Personalized Property Search',
  'Relocation Guidance',
  'No-Pressure Conversation',
];

export default function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal px-5 py-20 sm:px-8 sm:py-24">
      <Image
        src="/images/las-vegas-lifestyle.jpg"
        alt=""
        fill
        aria-hidden="true"
        className="object-cover opacity-15"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-14 -translate-y-full opacity-70 sm:h-16">
        <RidgeLine className="h-full w-full" color="#B08D57" opacity={0.4} />
      </div>

      <div className="relative mx-auto max-w-content">
        <p className="text-center text-[13px] font-medium uppercase tracking-[0.22em] text-champagne-light">
          Why Clients Work With Me
        </p>

        <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {trustPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2.5 text-[15px] text-ivory/85"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#CBAA76"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
