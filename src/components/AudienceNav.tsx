export default function AudienceNav() {
  return (
    <div className="audience-nav">
      <a href="#clinical" className="aud-card">
        <div className="aud-icon">🩺</div>
        <div className="aud-label">For Clinicians</div>
        <div className="aud-heading">I treat transplant<br />patients.</div>
        <p className="aud-desc">Evidence. Ordering. Clinical protocols. Everything you need to integrate Trunome GrafAssure into your surveillance workflow — for nephrologists, transplant surgeons, cardiologists, and hepatologists.</p>
        <div className="aud-link">Access clinical resources <span>→</span></div>
      </a>
      <a href="#access" className="aud-card">
        <div className="aud-icon">🌿</div>
        <div className="aud-label">For Patients &amp; Families</div>
        <div className="aud-heading">I received a<br />transplant.</div>
        <p className="aud-desc">Understand what Trunome does, why your doctor may recommend it, and how a simple blood draw protects the organ that gave you a second life. In simple, clear language.</p>
        <div className="aud-link">Learn what this means for you <span>→</span></div>
      </a>
    </div>
  );
}
