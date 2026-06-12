import { useEffect, useRef, useState } from 'react';

export default function Access() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', institution: '', email: '', phone: '', organ: '', role: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const revEls = section.querySelectorAll('.reveal, .reveal-l, .reveal-r');
    const obs = new IntersectionObserver(entries => {
      entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 100); obs.unobserve(e.target); } });
    }, { threshold: 0.06 });
    revEls.forEach(el => obs.observe(el));

    // Tilt on CTA box
    const box = section.querySelector<HTMLElement>('.cta-box');
    if (box) {
      box.addEventListener('mousemove', (e: MouseEvent) => {
        if (window.innerWidth < 768) return;
        const rect = box.getBoundingClientRect();
        const rx = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -3;
        const ry = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 3;
        box.style.transition = 'transform 0.1s ease-out';
        box.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      box.addEventListener('mouseleave', () => {
        box.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
        box.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      });
    }

    return () => obs.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  return (
    <section className="access-section" id="access" ref={sectionRef}>
      <div className="access-layout">
        <div className="reveal-l">
          <div className="access-eyebrow">Get Started</div>
          <h2 className="access-title">
            A test that<br /><strong>reaches your patient.</strong><br />Not the other way around.
          </h2>
          <p className="access-sub">Simple. Coordinated. No disruption to your clinical workflow. From request to report — we handle everything in between.</p>
          <div className="steps">
            {[
              { n: '01', title: 'Submit a Referral', desc: 'A two-minute online form. Your team requests the test — we take it from there.' },
              { n: '02', title: 'Sample Collection', desc: 'Coordinated at your centre or the nearest collection point. One blood draw.' },
              { n: '03', title: 'Report Delivered Directly to You', desc: 'A comprehensive Trunome report — actionable, clinician-ready, fast. Straight to your inbox.' },
            ].map(step => (
              <div className="step" key={step.n}>
                <div className="step-n">{step.n}</div>
                <div className="step-body">
                  <div className="step-title">{step.title}</div>
                  <p className="step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-r">
          <div className="cta-box">
            <div className="cta-box-label">Ready to Begin</div>
            <div className="cta-box-heading">Book a Trunome<br />GrafAssure™ Test</div>
            <p className="cta-box-sub" style={{ marginBottom: submitted ? '0' : '0' }}>
              Join 30+ transplant centres already protecting their patients.
            </p>

            {submitted ? (
              <div className="form-success" style={{ marginTop: '1.5rem' }}>
                <span style={{ fontSize: '1.2rem' }}>✓</span>
                <span>Request received! Our team will contact you within 24 hours.</span>
              </div>
            ) : (
              <form className="cta-form" onSubmit={handleSubmit}>
                <div className="cta-row">
                  <input
                    className="cta-input" type="text" name="name" placeholder="Your Full Name"
                    value={formData.name} onChange={handleChange} required
                  />
                  <select className="cta-select" name="role" value={formData.role} onChange={handleChange} required>
                    <option value="">Role / Specialty</option>
                    <option value="nephrologist">Nephrologist</option>
                    <option value="transplant-surgeon">Transplant Surgeon</option>
                    <option value="cardiologist">Cardiologist</option>
                    <option value="hepatologist">Hepatologist</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <input
                  className="cta-input" type="text" name="institution" placeholder="Hospital / Institution"
                  value={formData.institution} onChange={handleChange} required
                />
                <div className="cta-row">
                  <input
                    className="cta-input" type="email" name="email" placeholder="Email Address"
                    value={formData.email} onChange={handleChange} required
                  />
                  <input
                    className="cta-input" type="tel" name="phone" placeholder="Phone Number"
                    value={formData.phone} onChange={handleChange}
                  />
                </div>
                <select className="cta-select" name="organ" value={formData.organ} onChange={handleChange} required>
                  <option value="">Organ Type</option>
                  <option value="kidney">Kidney Transplant</option>
                  <option value="liver">Liver Transplant</option>
                  <option value="heart">Heart Transplant</option>
                  <option value="multiple">Multiple Organs</option>
                </select>
                <button type="submit" className="btn-gold" style={{ width: '100%', marginTop: '0.25rem', border: 'none', cursor: 'pointer' }}>
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                      <span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                      Submitting…
                    </span>
                  ) : 'Book a Test Now →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
