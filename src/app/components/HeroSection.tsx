'use client';

import { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { ArrowRight, ArrowUpRight, Check, Monitor, Smartphone, Zap } from 'lucide-react';
import styles from './HeroSection.module.css';

const devices = [
  { id: 'android', label: 'Android', icon: Smartphone, caption: 'Mobile panels' },
  { id: 'ios', label: 'iOS', icon: Smartphone, caption: 'Apple devices' },
  { id: 'pc', label: 'PC', icon: Monitor, caption: 'Desktop panels' },
];

export default function HeroSection() {
  const [activeDevice, setActiveDevice] = useState(0);

  return (
    <section className={styles.hero} data-depth-background>
      <div className={styles.artwork} aria-hidden="true">
        <AppImage src="/assets/images/samurai-home-background.png" alt="" width={1672} height={941} priority className={styles.backgroundImage} />
      </div>
      <div className={styles.overlay} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brandPill}><span aria-hidden="true" /> FIREPANELS <span className={styles.pillDivider} aria-hidden="true">/</span> GAMING STORE</div>
          <div className={styles.copy}>
            <p className={styles.kicker}>YOUR GAME. YOUR SETUP. YOUR EDGE.</p>
            <h1 className={styles.title}>LEVEL UP YOUR <span className={styles.warmText}>GAME.</span><br /><span className={styles.outlineText}>PLAY YOUR WAY.</span></h1>
            <p className={styles.description}>Explore Free Fire panels for Android, iOS, and PC. Choose your device, find your panel, and get back to the action.</p>
          </div>

          <div className={styles.platformPanel}>
            <div className={styles.panelHeading}><p>CHOOSE YOUR PLATFORM</p><span>01 — 04</span></div>
            <div className={styles.platforms} role="group" aria-label="Choose your platform">
              <Link href="/optimize" className={`${styles.platform} ${styles.optimize}`}>
                <div className={styles.tileTop}><Zap size={21} aria-hidden="true" /><ArrowUpRight size={14} aria-hidden="true" /></div>
                <span className={styles.platformName}>Optimize</span><span className={styles.platformCaption}>Fine-tune your play</span>
              </Link>
              {devices.map((device, index) => {
                const DeviceIcon = device.icon;
                const selected = activeDevice === index;
                return <button key={device.id} type="button" aria-pressed={selected} onClick={() => setActiveDevice(index)} className={`${styles.platform} ${selected ? styles.selected : ''}`}>
                  <span className={styles.tileTop}><DeviceIcon size={21} aria-hidden="true" /><span className={styles.selectionMark} aria-hidden="true">{selected ? <Check size={11} strokeWidth={3} /> : null}</span></span>
                  <span className={styles.platformName}>{device.label}</span><span className={styles.platformCaption}>{device.caption}</span>
                </button>;
              })}
            </div>
            <div className={styles.panelBottom}>
              <p className={styles.selectionText} aria-live="polite"><span aria-hidden="true" />{devices[activeDevice].label} selected</p>
              <Link href="/products" className={styles.openProducts}>Open Products <span><ArrowRight size={18} aria-hidden="true" /></span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
