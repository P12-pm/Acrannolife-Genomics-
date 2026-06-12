import { useEffect, useRef } from 'react';

export default function Testimonial() {
  const ref = useRef<HTMLElement>(null);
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
    <section className="testi-section" ref={ref}>
      <div className="testi-inner reveal">
        <span className="testi-mark">"</span>
        <p className="testi-quote">
          For the first time, I had an objective, non-invasive signal telling me this patient needed intervention —{' '}
          <strong>three weeks before any clinical symptom appeared.</strong>{' '}
          That window changed the outcome entirely.
        </p>
        <div className="testi-line" />
        <div className="testi-name">Dr. [Name], Senior Nephrologist</div>
        <div className="testi-role">[Institution Name] · Transplant Unit · India</div>
      </div>
    </section>
  );
}
