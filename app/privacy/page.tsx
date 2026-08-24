import { agent } from '@/lib/agent';

export const metadata = { title: 'Privacy Policy | Las Vegas Real Estate' };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 font-body text-charcoal">
      {/*
        TEMPLATE — This is a general-purpose privacy policy for a real
        estate lead-generation landing page. It is NOT a substitute for
        legal review. Have an attorney familiar with Nevada real estate
        advertising rules and applicable privacy law (e.g. CCPA/CPRA if
        you have California visitors) review this before launch.
      */}
      <h1 className="font-display text-3xl">Privacy Policy</h1>
      <p className="mt-3 text-sm text-graphite/60">Last updated: [Date]</p>

      <p className="mt-6 leading-relaxed text-graphite">
        This Privacy Policy explains how {agent.name} (&ldquo;we,&rdquo;
        &ldquo;us&rdquo;) collects, uses, and protects information submitted
        through this website (the &ldquo;Site&rdquo;).
      </p>

      <h2 className="mt-8 font-display text-xl">Information We Collect</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        When you submit the contact form, we collect the information you
        provide directly: your full name, email address, and phone number.
        We also automatically collect certain technical information, such
        as the page you arrived from, campaign or advertising source (for
        example, a TikTok ad), and general usage data through analytics
        tools described below.
      </p>

      <h2 className="mt-8 font-display text-xl">Why We Collect It</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        We use the information you submit to respond to your real estate
        inquiry, contact you about buying, selling, or relocating to Las
        Vegas, and to understand which advertising sources are effective so
        we can improve this Site. We do not sell your personal information.
      </p>

      <h2 className="mt-8 font-display text-xl">Contact Requests</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        By submitting the form, you agree to be contacted regarding your
        real estate inquiry by phone, email, or text. We do not treat form
        submission alone as consent to automated marketing calls or texts
        beyond what applicable law permits; where separate consent is
        required for automated or marketing communications, we will seek it
        explicitly.
      </p>

      <h2 className="mt-8 font-display text-xl">How We Store Your Information</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Submitted leads are stored in a secured database (Supabase) that is
        only accessible via authenticated, server-side requests. We do not
        expose lead data to the public or to unauthorized third parties.
      </p>

      <h2 className="mt-8 font-display text-xl">Analytics &amp; Advertising Pixels</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        This Site may use analytics and advertising technologies, including
        Google Analytics, the Meta (Facebook/Instagram) Pixel, and the
        TikTok Pixel. These tools help us understand Site traffic and
        measure the performance of advertising campaigns, including
        TikTok paid ads. They may use cookies or similar technologies to
        recognize your browser across visits. Each provider maintains its
        own privacy policy governing how it processes data on our behalf.
      </p>

      <h2 className="mt-8 font-display text-xl">Cookies &amp; Similar Technologies</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        The Site may use cookies or local storage to support basic
        functionality and the analytics/advertising tools described above.
        You can control cookies through your browser settings; disabling
        them may affect how the Site functions.
      </p>

      <h2 className="mt-8 font-display text-xl">Service Providers</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        We share information with service providers who help us operate
        this Site — for example, our database provider (Supabase) and our
        transactional email provider (Resend), which sends us a
        notification when you submit the form. These providers are only
        authorized to use your information to provide services to us.
      </p>

      <h2 className="mt-8 font-display text-xl">Data Security</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        We use reasonable administrative and technical safeguards to
        protect the information you submit, including server-side
        validation and restricted database access. No method of
        transmission or storage is completely secure, and we cannot
        guarantee absolute security.
      </p>

      <h2 className="mt-8 font-display text-xl">Data Retention</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        We retain lead information for as long as reasonably necessary to
        respond to your inquiry and maintain business records, unless you
        request deletion sooner.
      </p>

      <h2 className="mt-8 font-display text-xl">Your Choices</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        You may request access to, correction of, or deletion of the
        information you submitted by contacting us using the details
        below. You may also opt out of future communications at any time.
      </p>

      <h2 className="mt-8 font-display text-xl">Contact</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Questions about this Privacy Policy can be directed to{' '}
        <a href={agent.emailHref} className="text-champagne-dark underline underline-offset-4">
          {agent.email}
        </a>{' '}
        or {agent.phone}.
      </p>
    </main>
  );
}
