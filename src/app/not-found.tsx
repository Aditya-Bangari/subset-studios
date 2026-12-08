import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
      <Nav />
      <section
        className="bg-char text-ink min-h-[60vh] flex flex-col justify-center"
        style={{ padding: 'clamp(56px, 10vw, 120px) var(--pad-x)' }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-ink-soft mb-4">
          Error · Folio not found
        </span>
        <h1
          className="font-display font-light opsz-144 leading-[0.92] tracking-[-0.04em] max-w-[16ch]"
          style={{ fontSize: 'clamp(3rem, 10vw, 9rem)' }}
        >
          This page is <em className="italic">unbuilt.</em>
        </h1>
        <p className="font-display italic text-lg md:text-2xl mt-6 max-w-[40ch]">
          Try the <Link href="/work" className="border-b-2 border-ink">selected work</Link> or return <Link href="/" className="border-b-2 border-ink">home</Link>.
        </p>
      </section>
      <Footer />
    </>
  );
}
