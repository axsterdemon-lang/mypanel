import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ImagePlus, ArrowRight, Sparkles } from 'lucide-react';
import ApkOptions from './ApkOptions';
import styles from './optimize.module.css';
import GyroMotion from '@/components/GyroMotion';

export const metadata: Metadata = {
  title: 'Optimize | Axster Panels',
  description: 'The Optimize section of Axster Panels.',
};

const vipDetails = [
  { title: '10X Ultra Performance', text: 'Free Tool එකට වඩා 10 ගුණයක සුමට ක්‍රියාකාරීත්වය' },
  { title: 'Ultra 90 FPS & 120 FPS Unlocker', text: 'Frame Drops බිංදුවටම අඩු කිරීම' },
  { title: 'Auto Headshot & Precision Drag Assist', text: 'ඉලක්කය සෘජුවම Head එකට Lock වීම' },
  { title: '100% Anti-Blacklist & Safe Memory Bypass', text: 'Main ID එකට 100% ආරක්ෂිතයි' },
  { title: 'Floating Crosshair', text: 'කුඩා තිර සඳහා Floating Target Lock' },
  { title: '24/7 VIP Admin Support', text: 'නොමිලේ AnyDesk / TeamViewer Live Setup සහාය' },
];

export default function OptimizePage() {
  return (
    <div className={`${styles.pageScene} flex min-h-screen flex-col`} data-depth-background>
      <div className={styles.sceneBackdrop} aria-hidden="true">
        <div className={styles.sceneMotion}>
          <Image src="/assets/images/optimize-samurai-background.png" alt="" fill priority sizes="100vw" className={styles.sceneImage} />
        </div>
      </div>
      <div className={styles.sceneOverlay} aria-hidden="true" />
      <Header />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-start gap-6 px-6 pb-24 pt-32 sm:pt-40">
        <Link href="/" className="text-sm font-bold text-muted-foreground transition-colors hover:text-foreground">
          Back to home
        </Link>
        <GyroMotion />
        <section className="w-full rounded-3xl border border-border bg-card/80 p-8 shadow-2xl backdrop-blur sm:p-12" aria-labelledby="optimize-title">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-primary">Axster Panels · Optimize</p>
          <h1 id="optimize-title" className={styles.heroTitle}><span>FREE AIM SENSI</span> <span>&amp; LAG FIX</span></h1>
          <p className={styles.heroSubtitle}><span lang="si">නොමිලේ බාගත කරගන්න</span> <span className={styles.downloadLabel}>(FREE DOWNLOAD)</span> <span className={styles.heroDash}>—</span> <span className={styles.safeLabel}>100% WORKING &amp; SAFE</span></p>
          <ul className={styles.heroFeatures} aria-label="Optimization features">
            {['RAM Boost', 'Touch Drag Assist', 'Sensi Calibration', 'Non-Root Safe'].map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </section>
        <section className={styles.grid} aria-label="Optimize products">
          {['01', '02'].map((number) => (
            <article key={number} className={styles.card} aria-labelledby={`optimize-${number}`}>
              <div className={`${styles.imageArea} ${number === '01' ? styles.posterArea : ''}`}>
                {number === '01' && <Image src="/assets/images/vip-optimizer-ultron.png" alt="ULTRON OPTIMIZE gaming poster with a masked samurai, three app screens and green and red highlights" fill sizes="(max-width: 640px) 100vw, 480px" className={styles.productImage} />}
                {number !== '01' && <span className={styles.badge}>OPTIMIZE / {number}</span>}
                {number !== '01' && <div className={styles.imagePlaceholder}>
                  <ImagePlus size={32} strokeWidth={1.4} aria-hidden="true" />
                  <span>Image coming soon</span>
                </div>}
                {number !== '01' && <span className={styles.number} aria-hidden="true">{number}</span>}
              </div>
              <div className={styles.content}>
                <p className={styles.eyebrow}><Sparkles size={13} aria-hidden="true" /> OPTIMIZE COLLECTION</p>
                <h2 id={`optimize-${number}`}>{number === '01' ? 'VIP OPTIMIZER V0.1' : `Optimize ${number}`}</h2>
                {number === '01' ? (
                  <ul className={styles.features} aria-label="VIP Optimizer product details">
                    {vipDetails.map((detail) => (
                      <li key={detail.title}>
                        <span className={styles.featureDot} aria-hidden="true" />
                        <div><strong>{detail.title}</strong><p lang="si">{detail.text}</p></div>
                      </li>
                    ))}
                  </ul>
                ) : <p className={styles.description}>Product details will be added soon.</p>}
                {number === '01' ? (
                  <ApkOptions />
                ) : <div className={styles.bottom}>
                  <div><span className={styles.priceLabel}>PRICE</span><p className={styles.price}>Coming soon</p></div>
                  <button type="button" className={styles.button} disabled>Coming soon <ArrowRight size={15} aria-hidden="true" /></button>
                </div>}
              </div>
            </article>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
