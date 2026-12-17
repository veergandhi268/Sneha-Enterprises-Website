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
          background: '#ffffff',
          color: '#3a2223',
          border: '2px solid #d4af37',
          boxShadow: '0 24px 60px rgba(25, 0, 1, 0.55)',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#3f0002',
            fontWeight: 700,
            letterSpacing: '2px',
            fontSize: '0.95rem',
            marginBottom: '22px',
          }}
        >
          <img
            src="/assets/images/logo_icon.png"
            alt="Sneha Enterprises"
            style={{ height: '36px', width: 'auto', borderRadius: '6px' }}
          />
          <span>SNEHA ENTERPRISES</span>
        </Link>
        <div
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: '4.5rem',
            lineHeight: 1,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #3f0002, #b8860b, #d4af37)',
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
            color: '#3f0002',
          }}
        >
          This Page Could Not Be Found
        </h1>
        <p style={{ fontSize: '0.95rem', lineHeight: 1.65, color: '#5c3f41', marginBottom: '28px' }}>
          The page you requested may have moved or no longer exists. Explore our agency portfolio, services, and AI
          solutions below.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          <Link
            to="/"
            style={{
              background: 'linear-gradient(135deg, #3f0002, #5e0004)',
              color: '#ffffff',
              border: '1px solid #d4af37',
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
                border: '1px solid rgba(63, 0, 2, 0.25)',
                background: '#fbf6f0',
                color: '#3f0002',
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
