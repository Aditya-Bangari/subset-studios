import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ContentsList from '@/components/ContentsList';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHead from '@/components/SectionHead';
import Wordmark from '@/components/Wordmark';
import PageTransition from '@/components/PageTransition';

export const metadata: Metadata = {
  title: 'Selected Work',
  description: 'Every project Subset Studios has built. Twelve so far. Hospitality, homes, retail, and workplaces — across Delhi, Gurugram, Pune, and Chandigarh.',
};

export default function WorkPage() {
  return (
    <PageTransition>
      <Nav />
      <section
        className="bg-char text-ink"
        style={{ padding: 'clamp(48px, 8vw, 96px) var(--pad-x) clamp(40px, 6vw, 72px)' }}
      >
        <SectionHead num="" label="Selected Work — Archive" right="2019 – 2025" />
        <h1
          className="font-display font-light opsz-144 leading-[0.92] tracking-[-0.04em]"
          style={{ fontSize: 'clamp(2.8rem, 9vw, 8rem)' }}
        >
          Twelve <em className="italic">built works.</em><br />
          <em className="italic">Quiet houses,</em> loud bars.
        </h1>
        <p
          className="font-display italic font-light mt-7 md:mt-10 max-w-[40ch]"
          style={{ fontSize: 'clamp(1rem, 1.6vw, 1.4rem)', lineHeight: 1.35 }}
        >
          And most things between. Each one took its time. Long conversations, more site visits than was reasonable, a lot of small decisions about materials.
        </p>
      </section>

      <ContentsList />
      <Footer />
      <ScrollReveal />
    </PageTransition>
  );
}
