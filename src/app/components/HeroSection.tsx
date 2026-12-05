'use client';

import { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { ArrowRight, ArrowUpRight, Check, MessageCircle, Monitor, Smartphone, Zap } from 'lucide-react';
import styles from './HeroSection.module.css';

const devices = [
  { id: 'optimize', label: 'Optimize', icon: Zap, caption: 'Fine-tune your play', href: '/optimize' },
  { id: 'android', label: 'Android panels', icon: Smartphone, caption: 'Mobile panels', href: '/products' },
  { id: 'ios', label: 'iOS panels', icon: Smartphone, caption: 'Apple devices', href: '/products' },
  { id: 'pc', label: 'PC panels', icon: Monitor, caption: 'Desktop panels', href: '/products' },
];

export default function HeroSection() {
  const [activeDevice, setActiveDevice] = useState(1);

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
              {devices.map((device, index) => {
                const DeviceIcon = device.icon;
                const selected = activeDevice === index;
                return <button key={device.id} type="button" aria-pressed={selected} onClick={() => setActiveDevice(index)} className={`${styles.platform} ${device.id === 'optimize' ? styles.optimize : ''} ${selected ? styles.selected : ''}`}>
                  <span className={styles.tileTop}><DeviceIcon size={21} aria-hidden="true" /><span className={styles.selectionMark} aria-hidden="true">{selected ? <Check size={11} strokeWidth={3} /> : null}</span></span>
                  <span className={styles.platformName}>{device.label}</span><span className={styles.platformCaption}>{device.caption}</span>
                </button>;
              })}
            </div>
            <div className={styles.panelBottom}>
              <p className={styles.selectionText} aria-live="polite"><span aria-hidden="true" />{devices[activeDevice].label} selected</p>
              <Link href={devices[activeDevice].href} className={styles.openProducts}>Open Products <span><ArrowRight size={18} aria-hidden="true" /></span></Link>
            </div>
          </div>
          <a href="https://whatsapp.com/channel/0029VbA6IELDuMRhuzbGE727" target="_blank" rel="noopener noreferrer" className={styles.channelButton}>
            <MessageCircle size={20} aria-hidden="true" />
            <span>Join WhatsApp Channel</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
