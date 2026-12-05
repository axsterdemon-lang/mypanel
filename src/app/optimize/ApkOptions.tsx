'use client';

import { useState } from 'react';
import { Download, Crown, ArrowUpRight } from 'lucide-react';
import styles from './optimize.module.css';

export default function ApkOptions() {
  const [plan, setPlan] = useState<'trial' | 'lifetime' | null>(null);

  return (
    <fieldset className={styles.apkOptions}>
      <legend>GET APK</legend>
      <div className={styles.optionGrid}>
        <label className={styles.apkOption}>
          <input type="radio" name="vip-optimizer-plan" value="trial" checked={plan === 'trial'} onChange={() => setPlan('trial')} aria-controls="vip-trial-details" />
          <span className={styles.optionBody}><Download size={20} aria-hidden="true" /><span>GET TRIAL</span></span>
        </label>
        <label className={styles.apkOption}>
          <input type="radio" name="vip-optimizer-plan" value="lifetime" checked={plan === 'lifetime'} onChange={() => setPlan('lifetime')} aria-controls="vip-trial-details" />
          <span className={styles.optionBody}><Crown size={20} aria-hidden="true" /><span>BUY LIFE TIME</span></span>
        </label>
      </div>
      <div id="vip-trial-details" aria-live="polite" aria-atomic="true">
        {plan && (
          <div className={styles.trialDetails}>
            <p className={styles.trialTitle}>{plan === 'trial' ? '2 DAY TRIAL' : 'BUY LIFE TIME'}</p>
            <p lang="si">{plan === 'trial'
              ? 'දින 2ක trial එකක් ලබාගැනීමට පහළ ඇති GET NOW button එක click කර, විවෘත වන අංකයට WhatsApp message එකක් දාන්න.'
              : 'LKR 500 සිට පැකේජ ලබා ගැනීමේ හැකියාව ඇත.'}</p>
            <p className={styles.trialContact}>WhatsApp · 077 315 3592</p>
            <a className={styles.getNow} href="https://wa.me/94773153592" target="_blank" rel="noopener noreferrer" aria-label="GET NOW — open WhatsApp at 077 315 3592">GET NOW <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        )}
      </div>
    </fieldset>
  );
}
