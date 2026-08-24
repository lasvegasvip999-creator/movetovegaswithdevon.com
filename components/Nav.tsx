import { agent } from '@/lib/agent';

export default function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-5 sm:px-8 sm:py-7">
        <span className="font-display text-lg tracking-wide text-ivory sm:text-xl">
          {agent.name}
          <span className="ml-2 hidden text-[11px] font-sans font-medium uppercase tracking-[0.18em] text-ivory/70 sm:inline">
            Las Vegas Real Estate
          </span>
        </span>
        <a
          href="#contact"
          className="rounded-full border border-ivory/40 px-4 py-2 text-[13px] font-medium text-ivory transition-colors hover:bg-ivory/10 sm:px-5"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
