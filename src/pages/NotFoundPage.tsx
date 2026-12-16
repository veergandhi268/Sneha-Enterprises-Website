import { Link } from 'react-router-dom';
import { useSeoMeta } from '@/hooks/useSeoMeta';

export function NotFoundPage() {
  useSeoMeta({
    title: 'Page Not Found | Sneha Enterprises',
    description: 'The requested page could not be found on Sneha Enterprises.',
    canonicalUrl: 'https://www.snehaenterprises.in/',
  });

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at top center, #261804 0%, #0d0900 70%)',
        color: '#f5eedc',
        fontFamily: "'Montserrat', sans-serif",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        textAlign: 'center',
      }}
    >
      <main
        style={{
          maxWidth: '560px',
          padding: '44px 32px',
          borderRadius: '18px',
          background: 'rgba(20, 14, 4, 0.85)',
          border: '1px solid rgba(212, 175, 55, 0.32)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.65)',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#fff',
            fontWeight: 700,
            letterSpacing: '2px',
            fontSize: '0.95rem',
            marginBottom: '24px',
          }}
        >
          <img src="/assets/images/logo_white_v2.png" alt="Sneha Enterprises" style={{ height: '34px', width: 'auto' }} />
          <span>SNEHA ENTERPRISES</span>
        </Link>
        <div
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: '4.5rem',
            lineHeight: 1,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #f0cc50, #d4af37, #a07820)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '12px',
          }}
        >
          404
        </div>
        <h1
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: '1.75rem',
            marginBottom: '12px',
            color: '#fff8e6',
          }}
        >
          This Page Could Not Be Found
        </h1>
        <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'rgba(245, 238, 220, 0.72)', marginBottom: '28px' }}>
          The page you requested may have moved or no longer exists. Explore our agency portfolio, services, and AI
          solutions below.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
          <Link
            to="/"
            style={{
              background: 'linear-gradient(135deg, #f0cc50, #d4af37)',
              color: '#0d0900',
              fontWeight: 700,
              padding: '12px 24px',
              borderRadius: '999px',
              textDecoration: 'none',
              fontSize: '0.85rem',
              letterSpacing: '0.8px',
              textTransform: 'uppercase',
            }}
          >
            Go to Home
          </Link>
          {[
            { to: '/about', label: 'About Us' },
            { to: '/services', label: 'Services' },
            { to: '/portfolio', label: 'Portfolio' },
            { to: '/ai', label: 'AI' },
            { to: '/contact', label: 'Contact Us' },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                border: '1px solid rgba(212, 175, 55, 0.5)',
                color: '#f0cc50',
                padding: '12px 20px',
                borderRadius: '999px',
                textDecoration: 'none',
                fontSize: '0.85rem',
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
export default NotFoundPage;
