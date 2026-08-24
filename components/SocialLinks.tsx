import { agent } from '@/lib/agent';

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 3.5c.4 2 1.9 3.5 4 3.7v2.6c-1.5.1-2.9-.4-4-1.2v6.1a5.1 5.1 0 1 1-4.4-5v2.7a2.4 2.4 0 1 0 1.7 2.3V3.5H14Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS: Record<string, () => JSX.Element> = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
};

/**
 * Renders Instagram/TikTok icon links only when a URL is set in
 * lib/agent.ts. No URL means no icon — never a placeholder or dead
 * link in production. Both open in a new tab.
 */
export default function SocialLinks({ className = '', iconClassName = '' }: SocialLinksProps) {
  const links = [
    { key: 'instagram', href: agent.social.instagram, label: 'Instagram' },
    { key: 'tiktok', href: agent.social.tiktok, label: 'TikTok' },
  ].filter((l) => l.href);

  if (links.length === 0) return null;

  return (
    <div className={className}>
      {links.map((l) => {
        const Icon = ICONS[l.key];
        return (
          <a
            key={l.key}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={l.label}
            className={iconClassName}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
