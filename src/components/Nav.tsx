import { useState, useEffect } from 'react';

interface NavProps {
  theme?: 'dark' | 'light';
  toggleTheme: () => void;
  scrollY: number;
}

export default function Nav({ toggleTheme, scrollY }: NavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = ['home', 'product', 'clinical', 'access'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 200) current = id;
    });
    setActiveSection(current);
  }, [scrollY]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { href: '#product', label: 'Trunome', section: 'product' },
    { href: '#clinical', label: 'Why It Matters', section: 'clinical' },
    { href: '#access', label: 'Book a Test', section: 'access' },
  ];

  return (
    <>

      <nav id="mainNav" className={`main-nav${scrollY > 50 ? ' scrolled' : ''}`}>
        <a href="#home" className="nav-logo">
          Acranno<span>life</span> Genomics
        </a>

        <ul className="nav-center">
          {navLinks.map(l => (
            <li key={l.href}>
              <a href={l.href} data-section={l.section} className={activeSection === l.section ? 'active' : ''}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            <svg className="icon-sun" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
            <svg className="icon-moon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
          <a href="#access" className="nav-cta">Request Now</a>
          <button
            className={`hamburger${menuOpen ? ' active' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {['Home', 'Trunome', 'Why It Matters', 'Book a Test'].map((label, i) => {
          const hrefs = ['#home', '#product', '#clinical', '#access'];
          return (
            <a key={label} href={hrefs[i]} className="mob-link" style={{ transitionDelay: `${i * 0.08 + 0.15}s` }}
              onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          );
        })}
      </div>
    </>
  );
}
