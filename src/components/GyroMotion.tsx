'use client';

import { useEffect, useRef, useState } from 'react';
import { Smartphone } from 'lucide-react';
import styles from './GyroMotion.module.css';

type OrientationAPI = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> };

export default function GyroMotion() {
  const anchor = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setAvailable(window.isSecureContext && 'DeviceOrientationEvent' in window && navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const section = anchor.current?.closest<HTMLElement>('[data-depth-background]');
    if (!section) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let baseline: { beta: number; gamma: number } | null = null;
    let last = 0;
    let received = false;
    const reset = () => {
      baseline = null;
      section.style.setProperty('--depth-x', '0px');
      section.style.setProperty('--depth-y', '0px');
    };
    const timeout = window.setTimeout(() => {
      if (!received) {
        setMessage('Motion data is unavailable. Check your browser motion settings.');
        setEnabled(false);
      }
    }, 5000);
    const onTilt = (event: DeviceOrientationEvent) => {
      if (document.hidden || reduce.matches || event.beta === null || event.gamma === null || !Number.isFinite(event.beta) || !Number.isFinite(event.gamma)) return;
      const now = performance.now();
      if (now - last < 40) return;
      last = now;
      if (!received) {
        received = true;
        clearTimeout(timeout);
        setMessage('3D motion active · tilt your phone');
      }
      if (!baseline) baseline = { beta: event.beta, gamma: event.gamma };
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      const delta = (value: number, start: number) => ((value - start + 540) % 360) - 180;
      const horizontal = delta(event.gamma, baseline.gamma);
      const vertical = delta(event.beta, baseline.beta);
      const angle = (screen.orientation?.angle ?? (window as Window & { orientation?: number }).orientation ?? 0) * Math.PI / 180;
      const x = clamp((horizontal * Math.cos(angle) + vertical * Math.sin(angle)) / 25) * -15;
      const y = clamp((vertical * Math.cos(angle) - horizontal * Math.sin(angle)) / 25) * -11;
      section.style.setProperty('--depth-x', `${x.toFixed(2)}px`);
      section.style.setProperty('--depth-y', `${y.toFixed(2)}px`);
    };
    const preferenceChanged = () => { if (reduce.matches) { setEnabled(false); setMessage('Motion paused by your Reduce Motion setting.'); } };
    window.addEventListener('deviceorientation', onTilt, { passive: true });
    window.addEventListener('orientationchange', reset);
    screen.orientation?.addEventListener('change', reset);
    document.addEventListener('visibilitychange', reset);
    reduce.addEventListener('change', preferenceChanged);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('deviceorientation', onTilt);
      window.removeEventListener('orientationchange', reset);
      screen.orientation?.removeEventListener('change', reset);
      document.removeEventListener('visibilitychange', reset);
      reduce.removeEventListener('change', preferenceChanged);
      reset();
    };
  }, [enabled]);

  const toggle = async () => {
    if (enabled) { setEnabled(false); setMessage('3D motion off'); return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMessage('Motion is paused by your Reduce Motion setting.'); return;
    }
    setPending(true);
    try {
      const api = window.DeviceOrientationEvent as OrientationAPI;
      // Must run directly from this click for iOS user-activation requirements.
      if (api.requestPermission && await api.requestPermission() !== 'granted') {
        setMessage('Motion permission was not allowed. You can try again in browser settings.'); return;
      }
      setMessage('Hold your phone comfortably, then tilt it gently…');
      setEnabled(true);
    } catch {
      setMessage('Motion access is unavailable in this browser.');
    } finally { setPending(false); }
  };

  return <div ref={anchor} className={styles.control}>
    {available && <><button type="button" onClick={toggle} disabled={pending} aria-pressed={enabled} className={styles.button}><Smartphone size={15} aria-hidden="true" />{pending ? 'Requesting motion…' : enabled ? 'Turn off 3D Motion' : 'Enable 3D Motion'}</button><span className={styles.status} role="status">{message}</span></>}
  </div>;
}
