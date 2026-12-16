import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS, SITE_INFO } from '@/data/site';
import { useRafScroll } from '@/hooks/useRafScroll';

interface NavbarProps {
  readonly visible?: boolean;
}

export function Navbar({ visible = true }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  const handleScroll = useCallback((y: number) => {
    setScrolled(y > 50);
  }, []);
  useRafScroll(handleScroll);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('click', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} id="main-header" className={`site-header${visible ? ' visible' : ''}${scrolled ? ' scrolled' : ''}`}>
      <div className="header-left">
        <Link to="/" className="header-logo">
          <img src="/assets/images/logo_icon.png" alt="Sneha Enterprises Logo" width={40} height={40} />
          <span className="brand-text">{SITE_INFO.brandName}</span>
        </Link>
        <div className="header-contact">
          <a href={SITE_INFO.phoneHref} className="contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
          <span className="contact-divider">|</span>
          <a href={SITE_INFO.emailHref} className="contact-item" title={SITE_INFO.email} aria-label={`Email ${SITE_INFO.email}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span>{SITE_INFO.email}</span>
          </a>
        </div>
      </div>

      <button
        type="button"
        className="mobile-menu-btn"
        aria-label="Toggle Menu"
        aria-expanded={menuOpen}
        onClick={(e) => {
          e.stopPropagation();
          setMenuOpen((prev) => !prev);
        }}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul className={`nav-links${menuOpen ? ' active' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `${item.isAi ? 'nav-ai-link' : ''}${isActive ? ' active' : ''}`.trim()}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </header>
  );
}
