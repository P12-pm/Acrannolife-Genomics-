import { useEffect, useRef } from 'react';

interface Props { theme: 'dark' | 'light'; }

export default function MoleculeCanvas({ theme }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function getColors() {
      const s = getComputedStyle(document.documentElement);
      return {
        teal: s.getPropertyValue('--teal').trim() || '#0FBFBF',
        gold: s.getPropertyValue('--gold').trim() || '#D4A24C',
      };
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = window.innerWidth * dpr;
      canvas!.height = window.innerHeight * dpr;
      canvas!.style.width = window.innerWidth + 'px';
      canvas!.style.height = window.innerHeight + 'px';
      ctx!.scale(dpr, dpr);
    }
    resize();

    interface Mol {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; pulseSpeed: number; pulsePhase: number;
      curOpacity: number; color: string;
    }

    const count = Math.min(50, Math.floor((window.innerWidth * window.innerHeight) / 18000));
    const mols: Mol[] = Array.from({ length: count }, () => {
      const colors = getColors();
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        size: Math.random() * 2.2 + 0.4,
        opacity: Math.random() * 0.28 + 0.04,
        pulseSpeed: Math.random() * 0.018 + 0.004,
        pulsePhase: Math.random() * Math.PI * 2,
        curOpacity: 0,
        color: Math.random() > 0.75 ? colors.gold : colors.teal,
      };
    });

    let t = 0;
    function draw(timestamp: number) {
      t = timestamp;
      const w = window.innerWidth, h = window.innerHeight;
      const colors = getColors();
      ctx!.clearRect(0, 0, w, h);

      mols.forEach(m => {
        m.x += m.vx; m.y += m.vy;
        m.curOpacity = m.opacity * (0.55 + 0.45 * Math.sin(t * m.pulseSpeed + m.pulsePhase));
        if (m.x < -20) m.x = w + 10;
        if (m.x > w + 20) m.x = -10;
        if (m.y < -20) m.y = h + 10;
        if (m.y > h + 20) m.y = -10;
      });

      // Connection lines
      for (let i = 0; i < mols.length; i++) {
        for (let j = i + 1; j < mols.length; j++) {
          const dx = mols[i].x - mols[j].x, dy = mols[i].y - mols[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx!.globalAlpha = (1 - dist / 140) * 0.07;
            ctx!.strokeStyle = colors.teal;
            ctx!.lineWidth = 0.5;
            ctx!.beginPath(); ctx!.moveTo(mols[i].x, mols[i].y); ctx!.lineTo(mols[j].x, mols[j].y); ctx!.stroke();
          }
        }
      }

      // Dots + glow
      mols.forEach(m => {
        ctx!.globalAlpha = m.curOpacity;
        ctx!.fillStyle = m.color;
        ctx!.beginPath(); ctx!.arc(m.x, m.y, m.size, 0, Math.PI * 2); ctx!.fill();

        if (m.size > 1.2) {
          const gr = ctx!.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.size * 4);
          gr.addColorStop(0, m.color); gr.addColorStop(1, 'transparent');
          ctx!.globalAlpha = m.curOpacity * 0.28;
          ctx!.fillStyle = gr;
          ctx!.beginPath(); ctx!.arc(m.x, m.y, m.size * 4, 0, Math.PI * 2); ctx!.fill();
        }
      });

      ctx!.globalAlpha = 1;
      animRef.current = requestAnimationFrame(draw);
    }

    animRef.current = requestAnimationFrame(draw);

    const handleResize = () => {
      resize();
      mols.forEach(m => { m.x = Math.random() * window.innerWidth; m.y = Math.random() * window.innerHeight; });
    };
    window.addEventListener('resize', handleResize);

    const handleVisibility = () => {
      if (document.hidden) cancelAnimationFrame(animRef.current);
      else animRef.current = requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      id="moleculeCanvas"
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none', opacity: 0.45 }}
    />
  );
}
