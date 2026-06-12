import { useEffect, useRef } from 'react';

export default function Logos() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 80); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <div className="logos-section reveal" ref={ref}>
        <div className="logos-label">Trusted by clinicians at India's leading transplant centres</div>
        <div className="logos-row">
          {['HOSPITAL 01', 'HOSPITAL 02', 'HOSPITAL 03', 'HOSPITAL 04', 'HOSPITAL 05'].map(h => (
            <div className="logo-box" key={h}>{h}</div>
          ))}
        </div>
      </div>
      <div className="jr-ribbon">
        <span className="jr-label">Evidence published in</span>
        <span className="jr-tag">NEJM</span><span className="jr-dot">·</span>
        <span className="jr-tag">Nature Medicine</span><span className="jr-dot">·</span>
        <span className="jr-tag">Transplantation Journal</span><span className="jr-dot">·</span>
        <span className="jr-tag">DART RCT 2022</span>
      </div>
    </>
  );
}
