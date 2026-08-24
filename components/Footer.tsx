import { agent } from '@/lib/agent';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="bg-charcoal px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-content flex-col gap-8 border-t border-ivory/10 pt-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5 text-[13px] text-ivory/60">
          <p className="font-display text-base text-ivory/90">{agent.name}</p>
          <p>{agent.title}</p>
          <p>{agent.brokerage}</p>
          <p>{agent.licenseLine}</p>
          <p className="pt-1.5">
            <a href={agent.phoneHref} className="hover:text-ivory">
              {agent.phone}
            </a>
          </p>
          <p>
            <a href={agent.emailHref} className="hover:text-ivory">
              {agent.email}
            </a>
          </p>

          <SocialLinks className="flex gap-4 pt-2 text-ivory/60" iconClassName="transition-colors hover:text-champagne-light" />

          {/* Equal Housing Opportunity */}
          <div className="flex items-center gap-2 pt-3 text-ivory/50">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 11.5 12 4l9 7.5M5.5 10v9a1 1 0 0 0 1 1H10v-5.5h4V20h3.5a1 1 0 0 0 1-1v-9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Equal Housing Opportunity</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 text-[13px] text-ivory/60 sm:items-end">
          <div className="flex gap-5">
            <a href="/privacy" className="transition-colors hover:text-ivory">
              Privacy Policy
            </a>
            <a href="/terms" className="transition-colors hover:text-ivory">
              Terms of Use
            </a>
          </div>
          <p>&copy; {new Date().getFullYear()} {agent.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
