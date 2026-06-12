interface Props { scrollY: number; }

export default function StickyBar({ scrollY }: Props) {
  return (
    <a href="#access" className={`sticky-bar${scrollY > 700 ? ' show' : ''}`}>
      <span className="sticky-dot" />
      <span className="sticky-text">Book a Trunome Test</span>
    </a>
  );
}
