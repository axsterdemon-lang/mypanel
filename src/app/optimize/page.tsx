import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ImagePlus, ArrowRight, Sparkles } from 'lucide-react';
import styles from './optimize.module.css';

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
        <section className={styles.grid} aria-label="Optimize products">
          {['01', '02'].map((number) => (
            <article key={number} className={styles.card} aria-labelledby={`optimize-${number}`}>
              <div className={`${styles.imageArea} ${number === '01' ? styles.posterArea : ''}`}>
                {number === '01' && <Image src="/assets/images/optimize-01-axster-purple.png" alt="AXSTER 999 purple gaming poster featuring a masked character, app previews and feature labels" fill sizes="(max-width: 640px) 100vw, 480px" className={styles.productImage} />}
                {number !== '01' && <span className={styles.badge}>OPTIMIZE / {number}</span>}
                {number !== '01' && <div className={styles.imagePlaceholder}>
                  <ImagePlus size={32} strokeWidth={1.4} aria-hidden="true" />
                  <span>Image coming soon</span>
                </div>}
                {number !== '01' && <span className={styles.number} aria-hidden="true">{number}</span>}
              </div>
              <div className={styles.content}>
                <p className={styles.eyebrow}><Sparkles size={13} aria-hidden="true" /> OPTIMIZE COLLECTION</p>
                <h2 id={`optimize-${number}`}>Optimize {number}</h2>
                <p className={styles.description}>Product details will be added soon.</p>
                <div className={styles.bottom}>
                  <div><span className={styles.priceLabel}>PRICE</span><p className={styles.price}>Coming soon</p></div>
                  <button type="button" className={styles.button} disabled>Coming soon <ArrowRight size={15} aria-hidden="true" /></button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
