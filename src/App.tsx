import { useEffect, useState, useCallback } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import AudienceNav from './components/AudienceNav';
import Statement from './components/Statement';
import TrustNumbers from './components/TrustNumbers';
import Product from './components/Product';
import Clinical from './components/Clinical';
import Testimonial from './components/Testimonial';
import Logos from './components/Logos';
import Access from './components/Access';
import Ecosystem from './components/Ecosystem';
import Footer from './components/Footer';
import StickyBar from './components/StickyBar';
import MoleculeCanvas from './components/MoleculeCanvas';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('acranno-theme');
    if (stored === 'light' || stored === 'dark') {
      setTheme(stored as 'dark' | 'light');
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('acranno-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'dark' ? 'light' : 'dark');
  }, []);

  return (
    <div className="app-root">
      <MoleculeCanvas theme={theme} />
      <Nav theme={theme} toggleTheme={toggleTheme} scrollY={scrollY} />
      <Hero theme={theme} />
      <AudienceNav />
      <Statement />
      <TrustNumbers />
      <Product />
      <Clinical />
      <Testimonial />
      <Logos />
      <Access />
      <Ecosystem />
      <Footer />
      <StickyBar scrollY={scrollY} />
    </div>
  );
}
