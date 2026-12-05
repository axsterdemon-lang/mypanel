import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Optimize | Axster Panels',
  description: 'The Optimize section of Axster Panels.',
};

export default function OptimizePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background" style={{ backgroundImage: 'radial-gradient(ellipse at 80% 15%, rgba(0, 212, 255, .1), transparent 50%), radial-gradient(ellipse at 15% 35%, rgba(255, 107, 0, .1), transparent 50%)' }}>
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start gap-6 px-6 pb-24 pt-32 sm:pt-40">
        <Link href="/" className="text-sm font-bold text-muted-foreground transition-colors hover:text-foreground">
          Back to home
        </Link>
        <section className="w-full rounded-3xl border border-border bg-card/80 p-8 shadow-2xl backdrop-blur sm:p-12" aria-labelledby="optimize-title">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary">Axster Panels · Optimize</p>
          <h1 id="optimize-title" className="text-4xl font-extrabold text-foreground sm:text-6xl">Optimize<span className="text-electric">.</span></h1>
        </section>
      </main>
      <Footer />
    </div>
  );
}
