import { useEffect, useRef } from 'react';

const biomarkers = [
  { idx: '01', name: 'dd-cfDNA Percentage', type: 'CORE', novel: false },
  { idx: '02', name: 'Absolute Quantification', type: 'NOVEL', novel: true },
  { idx: '03', name: 'Fragmentation Profile', type: 'NOVEL', novel: true },
  { idx: '04', name: 'T-cell Apoptotic Marker', type: 'NOVEL', novel: true },
  { idx: '05', name: 'Integrated Multi-Biomarker Score', type: 'NOVEL', novel: true },
];

export default function Product() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const revEls = section.querySelectorAll('.reveal, .reveal-l, .reveal-r');
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 80); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    revEls.forEach(el => obs.observe(el));

    // Biomarker stagger
    const bmStack = section.querySelector('.bm-stack');
    if (bmStack) {
      const bmObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.bm-row').forEach((row, i) => {
              setTimeout(() => row.classList.add('visible'), i * 120);
            });
            bmObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      bmObs.observe(bmStack);
    }

    return () => obs.disconnect();
  }, []);

  return (
    <section className="product-section" id="product" ref={sectionRef}>
      <div className="product-layout">
        <div className="reveal-l">
          <div className="prod-eyebrow">Our Flagship Science</div>
          <div className="prod-headline">Trunome<br /><strong>GrafAssure™</strong></div>
          <div className="prod-tagline">Five biomarkers. One blood draw. The clearest window into your patient's graft.</div>
          <p className="prod-body">
            A biopsy tells you what has already happened. Trunome GrafAssure tells you what is <em>about to happen</em> — weeks earlier, non-invasively, with a level of precision never before available in India.
          </p>
          <div className="bm-stack">
            {biomarkers.map(bm => (
              <div className={`bm-row${bm.novel ? ' novel' : ''}`} key={bm.idx}>
                <span className="bm-idx">{bm.idx}</span>
                <span className="bm-name">{bm.name}</span>
                <span className="bm-type">{bm.type}</span>
              </div>
            ))}
          </div>
          <a href="#access" className="btn-primary">Explore Trunome GrafAssure ↗</a>
        </div>

        <div className="pv-panel reveal-r">
          <div className="pv-card">
            <div className="pv-top">
              <div className="pv-badge">Acrannolife Genomics — Graft Surveillance Platform</div>
              <div className="pv-title">Trunome<br /><span>GrafAssure™</span></div>
            </div>
            <div className="pv-middle">
              <div className="pv-stat-row">
                {[{ num: '97%', label: 'Sensitivity' }, { num: '5', label: 'Biomarkers' }, { num: '3wk', label: 'Avg Early\nDetection' }].map(s => (
                  <div className="pv-stat" key={s.label}>
                    <div className="pv-stat-num">{s.num}</div>
                    <div className="pv-stat-label" style={{ whiteSpace: 'pre-line' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pv-bottom">
              {['dd-cfDNA %', 'Absolute Quantification', 'Fragmentation Profile', 'T-cell Apoptotic Marker', 'Integrated Score'].map(p => (
                <span className="pv-pill" key={p}>{p}</span>
              ))}
            </div>
            <div className="pv-organs">
              <div className="pv-organ-label">Validated For</div>
              <div className="pv-organ-list">Kidney · Liver · Heart</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
