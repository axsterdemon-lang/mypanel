'use client';

import { useEffect, useRef } from 'react';
import styles from './TouchGlow.module.css';

type Glow = { x: number; y: number; born: number; tap: boolean };

export default function TouchGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let glows: Glow[] = [];
    let frame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastTrail = 0;

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      glows = [];
      context.clearRect(0, 0, width, height);
    };
    const resize = () => {
      clear();
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);
      glows = glows.filter(glow => now - glow.born < (glow.tap ? 650 : 400));
      for (const glow of glows) {
        const progress = Math.min(1, (now - glow.born) / (glow.tap ? 650 : 400));
        const fade = (1 - progress) ** 2;
        const radius = glow.tap ? 12 + progress * 38 : 5 + progress * 15;
        const light = context.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, radius);
        light.addColorStop(0, `rgba(255, 229, 165, ${fade * .45})`);
        light.addColorStop(.4, `rgba(220, 151, 255, ${fade * .25})`);
        light.addColorStop(1, 'rgba(180, 110, 255, 0)');
        context.fillStyle = light;
        context.beginPath();
        context.arc(glow.x, glow.y, radius, 0, Math.PI * 2);
        context.fill();
        if (glow.tap) {
          context.strokeStyle = `rgba(245, 202, 255, ${fade * .75})`;
          context.lineWidth = 1.2;
          context.beginPath();
          context.arc(glow.x, glow.y, 6 + progress * 36, 0, Math.PI * 2);
          context.stroke();
        }
      }
      frame = glows.length ? requestAnimationFrame(draw) : 0;
    };
    const add = (x: number, y: number, tap: boolean) => {
      if (preference.matches || document.hidden) return;
      const now = performance.now();
      if (!tap && now - lastTrail < 55) return;
      if (!tap) lastTrail = now;
      glows.push({ x, y, born: now, tap });
      if (glows.length > 18) glows.shift();
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const down = (event: PointerEvent) => add(event.clientX, event.clientY, true);
    // Passive touch events continue during native scrolling after pointercancel.
    const touchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) add(touch.clientX, touch.clientY, false);
    };
    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' && event.buttons) add(event.clientX, event.clientY, false);
    };
    const wheel = (event: WheelEvent) => add(event.clientX, event.clientY, false);
    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointermove', pointerMove, { passive: true });
    window.addEventListener('touchmove', touchMove, { passive: true });
    window.addEventListener('wheel', wheel, { passive: true });
    document.addEventListener('visibilitychange', clear);
    preference.addEventListener('change', clear);
    return () => {
      clear();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', pointerMove);
      window.removeEventListener('touchmove', touchMove);
      window.removeEventListener('wheel', wheel);
      document.removeEventListener('visibilitychange', clear);
      preference.removeEventListener('change', clear);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.overlay} aria-hidden="true" />;
}
