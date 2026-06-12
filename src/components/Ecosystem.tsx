import { useEffect, useRef } from 'react';

export default function Ecosystem() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const revEls = section.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 100); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    revEls.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="eco-section" ref={ref}>
      <div className="eco-hdr reveal">
        <div className="eco-eyebrow">Our Diagnostic Ecosystem</div>
        <h2 className="eco-title">Also from<br /><strong>Acrannolife Genomics</strong></h2>
        <p className="eco-sub">Powered by LAMP technology — fast, field-deployable, built for India's most pressing diagnostic needs.</p>
      </div>
      <div className="eco-grid reveal">
        <a href="#" className="eco-card">
          <div className="eco-lamp">LAMP Technology</div>
          <div className="eco-name">TBFYND</div>
          <p className="eco-desc">TB hides. TBFYND finds it — rapidly, accurately, in the settings where it matters most. Designed for India's TB burden. Built to act faster than the disease.</p>
          <div className="eco-link">Explore TBFYND <span>→</span></div>
        </a>
        <a href="#" className="eco-card">
          <div className="eco-lamp">LAMP Technology</div>
          <div className="eco-name">COVIQWIK</div>
          <p className="eco-desc">Point-of-care COVID detection that does not wait for a lab. Fast, reliable, field-deployable — because in a pandemic, speed is not a luxury. It is a lifeline.</p>
          <div className="eco-link">Explore COVIQWIK <span>→</span></div>
        </a>
      </div>
    </section>
  );
}
