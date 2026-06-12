import { useEffect, useRef } from 'react';

interface DNACanvasProps {
  theme: 'dark' | 'light';
}

export default function DNACanvas({ theme }: DNACanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    function getColors() {
      const style = getComputedStyle(document.documentElement);
      return {
        strand1: style.getPropertyValue('--dna-strand1').trim() || '#0FBFBF',
        strand2: style.getPropertyValue('--dna-strand2').trim() || '#D4A24C',
        teal: style.getPropertyValue('--teal').trim() || '#0FBFBF',
        cyan: style.getPropertyValue('--teal-bright').trim() || '#00E5FF',
        gold: style.getPropertyValue('--gold-glow').trim() || '#E8C06A',
      };
    }

    function resize() {
      const parent = canvas!.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const w = parent.offsetWidth;
      const h = parent.offsetHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + 'px';
      canvas!.style.height = h + 'px';
      ctx!.scale(dpr, dpr);
    }

    resize();

    // Particle pool
    interface Particle {
      x: number; y: number; vx: number; vy: number;
      life: number; decay: number; size: number; color: string;
    }
    let particles: Particle[] = [];

    function emitParticle(x: number, y: number, color: string) {
      if (particles.length > 60) return;
      particles.push({
        x, y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        life: 1,
        decay: Math.random() * 0.015 + 0.006,
        size: Math.random() * 2.5 + 0.5,
        color,
      });
    }

    function drawFrame(timestamp: number) {
      if (!canvas || !ctx) return;

      if (!lastTsRef.current) lastTsRef.current = timestamp;
      const delta = Math.min(timestamp - lastTsRef.current, 50);
      lastTsRef.current = timestamp;
      timeRef.current += delta * 0.00065;

      const t = timeRef.current;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const colors = getColors();

      ctx.clearRect(0, 0, w, h);

      // On desktop, draw DNA on the RIGHT half; on mobile, centered
      const isMobile = window.innerWidth <= 768;
      const centerX = isMobile ? w * 0.5 : w * 0.72;
      const amplitude = isMobile
        ? Math.min(w * 0.26, 88)
        : Math.min(w * 0.18, 130);

      const helixSpacing = isMobile ? 20 : 24;
      const nodeCount = Math.floor(h / helixSpacing) + 4;
      const px = (mouseRef.current.x - 0.5) * (isMobile ? 20 : 40);
      const py = (mouseRef.current.y - 0.5) * 18;

      const scrollY = (t * 45) % helixSpacing;

      // Ambient glow
      const ambGlow = ctx.createRadialGradient(centerX, h * 0.5, 0, centerX, h * 0.5, h * 0.45);
      ambGlow.addColorStop(0, colors.strand1 + '12');
      ambGlow.addColorStop(0.5, colors.strand2 + '06');
      ambGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = ambGlow;
      ctx.fillRect(0, 0, w, h);

      // ── Base pair connections
      for (let i = -2; i < nodeCount; i++) {
        const ywp = i * helixSpacing - scrollY;
        const y = ywp + py;
        if (y < -30 || y > h + 30) continue;

        const phase = (ywp / helixSpacing) * 0.38 + t * 1.6;
        const x1 = centerX + Math.sin(phase) * amplitude + px;
        const x2 = centerX + Math.sin(phase + Math.PI) * amplitude + px;
        const avgD = ((Math.sin(phase) + 1) / 2 + (Math.sin(phase + Math.PI) + 1) / 2) / 2;

        const bpGrad = ctx.createLinearGradient(x1, y, x2, y);
        bpGrad.addColorStop(0, colors.strand1);
        bpGrad.addColorStop(0.5, colors.gold);
        bpGrad.addColorStop(1, colors.strand2);

        ctx.globalAlpha = 0.07 + avgD * 0.20;
        ctx.strokeStyle = bpGrad;
        ctx.lineWidth = 0.8 + avgD;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();

        // Center nucleotide glow
        if (i % 2 === 0) {
          const mx = (x1 + x2) / 2;
          const gr = ctx.createRadialGradient(mx, y, 0, mx, y, 5 + avgD * 5);
          gr.addColorStop(0, i % 4 === 0 ? colors.cyan : colors.gold);
          gr.addColorStop(1, 'transparent');
          ctx.globalAlpha = 0.2 + avgD * 0.2;
          ctx.fillStyle = gr;
          ctx.beginPath(); ctx.arc(mx, y, 5 + avgD * 5, 0, Math.PI * 2); ctx.fill();
        }
      }

      // ── Draw strand helper
      function drawStrand(phaseOffset: number, color: string, glowWidth: number, coreWidth: number) {
        // glow pass
        ctx!.beginPath();
        let first = true;
        for (let i = -2; i < nodeCount; i++) {
          const ywp = i * helixSpacing - scrollY;
          const y = ywp + py;
          if (y < -30 || y > h + 30) { first = true; continue; }
          const phase = (ywp / helixSpacing) * 0.38 + t * 1.6 + phaseOffset;
          const x = centerX + Math.sin(phase) * amplitude + px;
          if (first) { ctx!.moveTo(x, y); first = false; }
          else {
            const prevYwp = (i - 1) * helixSpacing - scrollY;
            const prevPhase = (prevYwp / helixSpacing) * 0.38 + t * 1.6 + phaseOffset;
            const prevX = centerX + Math.sin(prevPhase) * amplitude + px;
            const prevY = prevYwp + py;
            ctx!.quadraticCurveTo(prevX, (prevY + y) / 2, x, y);
          }
        }
        ctx!.strokeStyle = color; ctx!.lineWidth = glowWidth; ctx!.globalAlpha = 0.14; ctx!.stroke();

        // core pass
        ctx!.beginPath();
        first = true;
        for (let i = -2; i < nodeCount; i++) {
          const ywp = i * helixSpacing - scrollY;
          const y = ywp + py;
          if (y < -30 || y > h + 30) { first = true; continue; }
          const phase = (ywp / helixSpacing) * 0.38 + t * 1.6 + phaseOffset;
          const x = centerX + Math.sin(phase) * amplitude + px;
          if (first) { ctx!.moveTo(x, y); first = false; }
          else {
            const prevYwp = (i - 1) * helixSpacing - scrollY;
            const prevPhase = (prevYwp / helixSpacing) * 0.38 + t * 1.6 + phaseOffset;
            const prevX = centerX + Math.sin(prevPhase) * amplitude + px;
            const prevY = prevYwp + py;
            ctx!.quadraticCurveTo(prevX, (prevY + y) / 2, x, y);
          }
        }
        ctx!.strokeStyle = color; ctx!.lineWidth = coreWidth; ctx!.globalAlpha = 0.85; ctx!.stroke();
      }

      drawStrand(0, colors.strand1, isMobile ? 4 : 6, isMobile ? 2 : 2.5);
      drawStrand(Math.PI, colors.strand2, isMobile ? 4 : 6, isMobile ? 2 : 2.5);

      // ── 3D Nodes with depth sorting
      interface NodeDef { x: number; y: number; depth: number; z: number; color: string; glow: string; }
      const allNodes: NodeDef[] = [];
      for (let i = -2; i < nodeCount; i++) {
        const ywp = i * helixSpacing - scrollY;
        const y = ywp + py;
        if (y < -10 || y > h + 10) continue;

        const ph1 = (ywp / helixSpacing) * 0.38 + t * 1.6;
        const ph2 = ph1 + Math.PI;

        allNodes.push({ x: centerX + Math.sin(ph1) * amplitude + px, y, depth: (Math.sin(ph1) + 1) / 2, z: Math.cos(ph1), color: colors.strand1, glow: colors.cyan });
        allNodes.push({ x: centerX + Math.sin(ph2) * amplitude + px, y, depth: (Math.sin(ph2) + 1) / 2, z: Math.cos(ph2), color: colors.strand2, glow: colors.gold });
      }
      allNodes.sort((a, b) => a.z - b.z);

      allNodes.forEach(node => {
        const ns = (isMobile ? 1.8 : 2) + node.depth * (isMobile ? 3 : 4);
        const sc = 0.7 + node.depth * 0.3;

        // outer glow
        if (node.depth > 0.45) {
          const gr = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, ns * 3.5 * sc);
          gr.addColorStop(0, node.glow);
          gr.addColorStop(0.4, node.color);
          gr.addColorStop(1, 'transparent');
          ctx.globalAlpha = 0.12 * node.depth;
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(node.x, node.y, ns * 3.5 * sc, 0, Math.PI * 2); ctx.fill();
        }

        // 3D shaded core
        const cg = ctx.createRadialGradient(node.x - ns * 0.3, node.y - ns * 0.3, ns * 0.1, node.x, node.y, ns * sc);
        cg.addColorStop(0, '#ffffff');
        cg.addColorStop(0.3, node.color);
        cg.addColorStop(1, node.color + '60');
        ctx.globalAlpha = 0.45 + node.depth * 0.55;
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(node.x, node.y, ns * sc, 0, Math.PI * 2); ctx.fill();

        // Emit particles occasionally
        if (Math.random() < (isMobile ? 0.015 : 0.022) && node.depth > 0.7) {
          emitParticle(node.x, node.y, Math.random() > 0.5 ? colors.strand1 : colors.strand2);
        }
      });

      // ── Particles
      ctx.globalAlpha = 1;
      particles = particles.filter(p => p.life > 0.01);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        p.life -= p.decay;
        p.vx *= 0.98; p.vy *= 0.98;

        // glow
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3);
        gr.addColorStop(0, p.color);
        gr.addColorStop(1, 'transparent');
        ctx.globalAlpha = p.life * 0.25;
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2); ctx.fill();

        // core
        ctx.globalAlpha = p.life * 0.75;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      });

      ctx.globalAlpha = 1;
      animRef.current = requestAnimationFrame(drawFrame);
    }

    animRef.current = requestAnimationFrame(drawFrame);

    const handleResize = () => { resize(); };
    window.addEventListener('resize', handleResize);

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight };
    };
    const handleTouch = (e: TouchEvent) => {
      if (e.touches[0]) {
        mouseRef.current = { x: e.touches[0].clientX / window.innerWidth, y: e.touches[0].clientY / window.innerHeight };
      }
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    window.addEventListener('touchmove', handleTouch, { passive: true });

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animRef.current);
      } else {
        lastTsRef.current = null;
        animRef.current = requestAnimationFrame(drawFrame);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('touchmove', handleTouch);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      id="dnaCanvas"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 2,
        pointerEvents: 'none',
      }}
    />
  );
}
