import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Profile from '@/components/Profile';
import Clients from '@/components/Clients';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHead from '@/components/SectionHead';
import PageTransition from '@/components/PageTransition';

export const metadata: Metadata = {
  title: 'The Studio',
  description: 'About Subset Studios and founder Jagdish Bangari — an independent architecture and interior practice in New Delhi.',
};

export default function StudioPage() {
  return (
    <PageTransition>
      <Nav />
      <section
        className="bg-paper text-ink"
        style={{ padding: 'clamp(64px, 10vw, 120px) var(--pad-x) clamp(40px, 6vw, 72px)' }}
      >
        <SectionHead num="" label="The Studio" right="A Profile" />
        <h1
          className="font-display font-light opsz-144 leading-[0.94] tracking-[-0.035em] max-w-[18ch]"
          style={{ fontSize: 'clamp(2.6rem, 7vw, 7rem)' }}
        >
          Founded on a <em className="italic"><span className="hl-char">question</span></em>, not an aesthetic.
        </h1>
      </section>

      <Profile />
      <Clients />
      <Footer />
      <ScrollReveal />
    </PageTransition>
  );
}
