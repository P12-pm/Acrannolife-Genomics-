export default function Footer() {
  const footerLinks = {
    Products: ['Trunome GrafAssure™', 'TBFYND', 'COVIQWIK', 'IVD Platforms'],
    Company: ['About Us', 'Scientific Advisory', 'Clinical Evidence', 'Careers'],
    Connect: ['Contact Us', 'Book a Test', 'Privacy Policy', 'Regulatory'],
  };

  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="footer-brand">Acranno<span>life</span> Genomics</div>
          <p className="footer-tagline">Built on peer-reviewed science. Validated in Indian clinical settings. Committed to every graft, every patient, every day.</p>
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <div className="footer-col-title">{title}</div>
            <ul className="footer-links">
              {links.map(l => <li key={l}><a href="#">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <p className="footer-trust">"Built on peer-reviewed science. Validated in Indian clinical settings."</p>
        <span className="footer-copy">© 2026 Acrannolife Genomics Pvt. Ltd. · Chennai, India</span>
      </div>
    </footer>
  );
}
