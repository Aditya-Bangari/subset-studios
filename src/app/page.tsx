import Cover from '@/components/Cover';
import Nav from '@/components/Nav';
import FoundersNote from '@/components/FoundersNote';
import ContentsList from '@/components/ContentsList';
import Ornament from '@/components/Ornament';
import Feature from '@/components/Feature';
import Profile from '@/components/Profile';
import Clients from '@/components/Clients';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';
import { getProject } from '@/lib/projects';

export default function HomePage() {
  // The Cover Story features Aku's Burgers at HQ27 — the new flagship
  const featured = getProject('akus-burgers-hq27')!;

  return (
    <>
      <Cover />
      <Nav />
      <FoundersNote />
      <ContentsList />
      <Ornament />
      <Feature project={featured} />
      <Ornament />
      <Profile />
      <Clients />
      <Footer />
      <ScrollReveal />
    </>
  );
}
