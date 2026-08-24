import { agent } from '@/lib/agent';

export const metadata = { title: 'Terms of Use | Las Vegas Real Estate' };

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 font-body text-charcoal">
      {/*
        TEMPLATE — General-purpose Terms of Use for a real estate
        lead-generation landing page. NOT a substitute for legal review.
        Have an attorney confirm this is appropriate for your brokerage
        and Nevada advertising requirements before launch.
      */}
      <h1 className="font-display text-3xl">Terms of Use</h1>
      <p className="mt-3 text-sm text-graphite/60">Last updated: [Date]</p>

      <p className="mt-6 leading-relaxed text-graphite">
        These Terms of Use govern your use of this website (the
        &ldquo;Site&rdquo;), operated by {agent.name}. By using the Site,
        you agree to these terms.
      </p>

      <h2 className="mt-8 font-display text-xl">Purpose of the Site</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        This Site is provided to share general information about Las Vegas
        real estate services and to allow visitors to submit a contact
        form to request personalized guidance.
      </p>

      <h2 className="mt-8 font-display text-xl">No Real Estate or Legal Advice</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Content on this Site is for general informational purposes only
        and does not constitute real estate, legal, financial, or tax
        advice. Property values, market conditions, and availability
        change and should be independently verified.
      </p>

      <h2 className="mt-8 font-display text-xl">Accuracy of Information</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        We aim to keep information on this Site accurate and current but
        make no guarantee of completeness or accuracy. Licensing and
        brokerage information displayed on this Site is provided for
        identification purposes and should be verified with the Nevada
        Real Estate Division if needed.
      </p>

      <h2 className="mt-8 font-display text-xl">Form Submissions</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        By submitting the contact form, you represent that the information
        you provide is accurate and that you consent to being contacted
        regarding your real estate inquiry, as described in our{' '}
        <a href="/privacy" className="text-champagne-dark underline underline-offset-4">
          Privacy Policy
        </a>
        .
      </p>

      <h2 className="mt-8 font-display text-xl">Intellectual Property</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        The design, text, and graphics on this Site are owned by or
        licensed to {agent.name} and may not be copied or reused without
        permission.
      </p>

      <h2 className="mt-8 font-display text-xl">No Guaranteed Results</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Nothing on this Site should be interpreted as a guarantee of any
        particular outcome, sale price, savings, or timeline.
      </p>

      <h2 className="mt-8 font-display text-xl">Limitation of Liability</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        To the fullest extent permitted by law, {agent.name} is not liable
        for any indirect, incidental, or consequential damages arising
        from your use of this Site.
      </p>

      <h2 className="mt-8 font-display text-xl">Changes to These Terms</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        We may update these Terms from time to time. Continued use of the
        Site after changes are posted constitutes acceptance of the
        updated Terms.
      </p>

      <h2 className="mt-8 font-display text-xl">Contact</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Questions about these Terms can be directed to{' '}
        <a href={agent.emailHref} className="text-champagne-dark underline underline-offset-4">
          {agent.email}
        </a>{' '}
        or {agent.phone}.
      </p>
    </main>
  );
}
