import { useEffect, useRef } from 'react';

const stats = [
  { num: 97, suffix: '%', strong: 'Sensitivity', desc: 'in detecting subclinical rejection — before a single symptom appears in your patient' },
  { num: 5, suffix: '', strong: 'Biomarkers', desc: 'in one blood draw — the most comprehensive graft surveillance panel available in India' },
  { num: 30, suffix: '+', strong: 'Transplant centres', desc: 'across India have placed their clinical trust in Trunome GrafAssure' },
  { num: 2000, suffix: '+', strong: 'Patient journeys', desc: 'monitored — every graft watched, every signal heard, every outcome protected' },
];

export default function TrustNumbers() {
  const sectionRef = useRef<HTMLElement>(null);
  const numRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animated = useRef(false);

  function animateCount(el: HTMLDivElement, target: number, suffix: string) {
    const duration = 2000;
    let start: number | null = null;
    function step(ts: number) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const val = Math.floor(eased * target);
      el.textContent = (val >= 1000 ? Math.floor(val / 1000) + 'K' : val) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Reveal
    const revEls = section.querySelectorAll('.reveal');
    const revObs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 80); revObs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    revEls.forEach(el => revObs.observe(el));

    // Counter animation
    const countObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          numRefs.current.forEach((el, i) => {
            if (el) animateCount(el, stats[i].num, stats[i].suffix);
          });
          countObs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    countObs.observe(section);

    return () => { revObs.disconnect(); countObs.disconnect(); };
  }, []);

  return (
    <section className="trust-section" ref={sectionRef}>
      <div className="trust-inner reveal">
        {stats.map((s, i) => (
          <div className="trust-item" key={s.strong}>
            <div className="trust-num" ref={el => { numRefs.current[i] = el; }}>
              {s.num >= 1000 ? Math.floor(s.num / 1000) + 'K' : s.num}{s.suffix}
            </div>
            <div className="trust-desc">
              <strong>{s.strong}</strong> {s.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
