import { useEffect, useRef } from 'react';

export default function Clinical() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const revEls = section.querySelectorAll('.reveal, .reveal-l, .reveal-r');
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 100); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    revEls.forEach(el => obs.observe(el));

    // 3D tilt for cards
    const cards = section.querySelectorAll<HTMLElement>('.cl-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e: MouseEvent) => {
        if (window.innerWidth < 768) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        const rx = ((y - rect.height / 2) / rect.height) * -4;
        const ry = ((x - rect.width / 2) / rect.width) * 4;
        card.style.transition = 'transform 0.1s ease-out';
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      });
    });

    return () => obs.disconnect();
  }, []);

  return (
    <section className="clinical-section" id="clinical" ref={sectionRef}>
      <div className="cl-header reveal">
        <div className="cl-eyebrow">Why It Changes Everything</div>
        <h2 className="cl-title">
          Two doctors.<br />Same patient.<br /><em>Very different</em> <strong>outcomes.</strong>
        </h2>
      </div>
      <div className="cl-grid reveal">
        <div className="cl-card without">
          <div className="cl-tag">Without Trunome</div>
          <div className="cl-heading">Watching.<br />Waiting.<br />Hoping.</div>
          <p className="cl-body">The standard of care relies on biopsy — invasive, delayed, and unable to detect what's happening at the molecular level. By the time damage shows, it is often irreversible.</p>
          <div className="cl-divider" />
          <div className="cl-outcome">⚠ Graft loss. Emergency intervention. Preventable harm.</div>
        </div>
        <div className="cl-card with-t">
          <div className="cl-tag">✦ With Trunome GrafAssure™</div>
          <div className="cl-heading">A signal.<br />Three weeks early.<br />A decision made in time.</div>
          <p className="cl-body">Five biomarkers converge into one clear answer. The clinician knows — precisely, non-invasively — weeks before symptoms surface. There is no guesswork. There is only a window to act.</p>
          <div className="cl-divider" />
          <div className="cl-outcome">✓ Early intervention. Graft preserved. Life protected.</div>
        </div>
        <div className="cl-card patient">
          <div className="cl-tag">For the Patient</div>
          <div className="cl-heading">No biopsy.<br />No waiting.<br />Just a blood draw.</div>
          <p className="cl-body">One tube of blood. No hospital admission for the test. No needle in the organ. Just the quiet reassurance that someone is watching — and will tell your doctor the moment something changes.</p>
          <div className="cl-divider" />
          <div className="cl-outcome">◎ A life lived fully. Not in fear of the next biopsy.</div>
        </div>
      </div>
    </section>
  );
}
