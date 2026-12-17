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
        background: 'radial-gradient(circle at top center, #5c0004 0%, #3f0002 55%, #220001 100%)',
        color: '#ffffff',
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
          width: '100%',
          padding: '44px 28px',
          borderRadius: '20px',
          background: 'linear-gradient(155deg, #4b0003 0%, #3f0002 58%, #260001 100%)',
          color: '#ffffff',
          border: '2px solid #d4af37',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65), 0 0 30px rgba(212, 175, 55, 0.2)',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#ffffff',
            fontWeight: 700,
            letterSpacing: '2px',
            fontSize: '0.95rem',
            marginBottom: '22px',
          }}
        >
          <img
            src="/assets/images/logo_icon.png"
            alt="Sneha Enterprises"
            style={{ height: '36px', width: 'auto', borderRadius: '6px', border: '1px solid #d4af37' }}
          />
          <span>SNEHA ENTERPRISES</span>
        </Link>
        <div
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: '4.5rem',
            lineHeight: 1,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #fff5c0, #e5c158, #d4af37)',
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
            fontWeight: 700,
            marginBottom: '12px',
            color: '#ffffff',
          }}
        >
          This Page Could Not Be Found
        </h1>
        <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: 'rgba(255, 245, 240, 0.88)', marginBottom: '28px' }}>
          The page you requested may have moved or no longer exists. Explore our agency portfolio, services, and AI
          solutions below.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          <Link
            to="/"
            style={{
              background: 'linear-gradient(135deg, #d4af37, #e5c158)',
              color: '#3f0002',
              border: '1px solid #fff3c4',
              fontWeight: 700,
              padding: '12px 24px',
              borderRadius: '999px',
              textDecoration: 'none',
              fontSize: '0.84rem',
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
                border: '1px solid rgba(229, 193, 88, 0.55)',
                background: 'rgba(40, 0, 1, 0.85)',
                color: '#e5c158',
                fontWeight: 600,
                padding: '12px 18px',
                borderRadius: '999px',
                textDecoration: 'none',
                fontSize: '0.84rem',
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
