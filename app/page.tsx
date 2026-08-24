import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import HowICanHelp from '@/components/HowICanHelp';
import PersonalConnection from '@/components/PersonalConnection';
import TrustSection from '@/components/TrustSection';
import SecondCTA from '@/components/SecondCTA';
import Footer from '@/components/Footer';
import MobileStickyCTA from '@/components/MobileStickyCTA';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-ivory">
      <Nav />
      <Hero />
      <HowICanHelp />
      <PersonalConnection />
      <TrustSection />
      <SecondCTA />
      <Footer />
      <MobileStickyCTA />
    </main>
  );
}
