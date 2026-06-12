import { useEffect, useRef } from 'react';
import DNACanvas from './DNACanvas';

interface HeroProps { theme: 'dark' | 'light'; }

export default function Hero({ theme }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  // Cursor glow
  const glowRef = useRef<HTMLDivElement>(null);
  const glowPos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const glowAnimRef = useRef<number>(0);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || window.innerWidth <= 768) return;

    const onMove = (e: MouseEvent) => {
      glowPos.current.tx = e.clientX;
      glowPos.current.ty = e.clientY;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    function animGlow() {
      glowPos.current.x += (glowPos.current.tx - glowPos.current.x) * 0.08;
      glowPos.current.y += (glowPos.current.ty - glowPos.current.y) * 0.08;
      if (glow) {
        glow.style.left = glowPos.current.x + 'px';
        glow.style.top = glowPos.current.y + 'px';
        glow.style.opacity = '1';
      }
      glowAnimRef.current = requestAnimationFrame(animGlow);
    }
    glowAnimRef.current = requestAnimationFrame(animGlow);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(glowAnimRef.current);
    };
  }, []);

  return (
    <>
      {/* Cursor glow */}
      <div ref={glowRef} className="cursor-glow" />

      {/* Floating orbs */}
      <div className="gradient-orb gradient-orb-1" />
      <div className="gradient-orb gradient-orb-2" />
      <div className="gradient-orb gradient-orb-3" />

      <section className="hero" id="home" ref={heroRef}>
        {/* Background Video */}
        <div className="hero-video-wrap">
          <video autoPlay muted loop playsInline preload="metadata"
            poster="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1600&q=80&auto=format">
            <source src="https://videos.pexels.com/video-files/5765832/5765832-uhd_2560_1440_30fps.mp4" type="video/mp4" />
          </video>
          <div className="hero-video-overlay" />
        </div>

        {/* DNA Canvas — renders on ALL screen sizes */}
        <DNACanvas theme={theme} />

        <div className="hero-left">
          <div className="hero-mono">India's First Multi-Biomarker dd-cfDNA Platform</div>
          <h1>
            The graft speaks<br />
            <em>before</em><br />
            <strong>rejection does.</strong>
          </h1>
          <p className="hero-sub">
            Every transplanted organ sends distress signals weeks before a crisis.<br />
            <strong>Trunome GrafAssure™</strong> is the only test in India that listens — non-invasively, precisely, early enough to act.
          </p>
          <div className="hero-actions">
            <a href="#access" className="btn-primary">Request a Test ↗</a>
            <a href="#product" className="btn-outline">See the Science →</a>
          </div>
          <div className="hero-proof">
            {[
              { num: '97', suffix: '%', label: 'Sensitivity\ndetection' },
              { num: '5', suffix: '', label: 'Biomarkers\none draw' },
              { num: '30', suffix: '+', label: 'Transplant\ncentres' },
              { num: '2K', suffix: '+', label: 'Patient\njourneys' },
            ].map(item => (
              <div className="proof-item" key={item.label}>
                <div className="proof-num">
                  {item.num}<span>{item.suffix}</span>
                </div>
                <div className="proof-label" style={{ whiteSpace: 'pre-line' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-float-card">
            <div className="float-label">Live Graft Surveillance</div>
            <div className="float-text">
              <span className="float-dot" />
              Subclinical signal detected —<br />
              <span style={{ fontSize: '0.85rem', color: 'var(--text-soft)', fontFamily: "'IBM Plex Mono',monospace", fontWeight: 400 }}>
                21 days before clinical symptom
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
