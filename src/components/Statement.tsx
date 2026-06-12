import { useEffect, useRef } from 'react';

export default function Statement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="statement-section" ref={sectionRef}>
      <div className="stmt-eyebrow reveal">The Problem We Solve</div>
      <p className="stmt-text reveal">
        Every year, thousands of transplanted organs fail —<br />
        not because medicine lacked answers,<br />
        but because the <em>warning came too late.</em><br />
        <strong>We changed that.</strong>
      </p>
      <p className="stmt-caption reveal">
        Trunome GrafAssure detects graft injury at the molecular level — weeks before biopsy, weeks before symptoms — giving clinicians the time they need to intervene and preserve the organ that defines a patient's life.
      </p>
    </section>
  );
}
