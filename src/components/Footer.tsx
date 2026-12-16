import { Link } from 'react-router-dom';
import { NAV_ITEMS, SITE_INFO } from '@/data/site';

export function Footer() {
  return (
    <section className="footer-sec mt-0">
      <div className="container">
        <div className="row">
          <div>
            <Link to="/" title={SITE_INFO.brandName} rel="home">
              <img src="/assets/images/logo_footer_v3.png" alt="Sneha Enterprises Logo" className="logo" loading="lazy" decoding="async" width={110} height={110} />
            </Link>
            <p>
              Sneha Enterprises is a premier 360° creative advertising and branding agency with 25+ years of excellence
              in mainline advertising, digital marketing, web design, and media production in Mumbai.
            </p>
          </div>

          <div>
            <h2 className="quick-links_heading">Quick Links</h2>
            <ul className="quick-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to} className="line-hover">
                  <Link to={item.to} className={item.isAi ? 'nav-ai-link' : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer_address">
            <h3>{SITE_INFO.brandName}</h3>
            <p>
              {SITE_INFO.addressLines[0]}
              <br />
              {SITE_INFO.addressLines[1]}
              <br />
              {SITE_INFO.addressLines[2]}
            </p>
            <p>
              <b>M:</b> <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
              <br />
              <b>T:</b> <a href={SITE_INFO.landline1Href}>{SITE_INFO.landline1Display}</a> /{' '}
              <a href={SITE_INFO.landline2Href}>{SITE_INFO.landline2Display}</a>
              <br />
              <b>E:</b> <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
            </p>
          </div>
        </div>

        <div className="copyright-bar">
          <span>{SITE_INFO.copyright}</span>
          <span>{SITE_INFO.tagline}</span>
        </div>
      </div>
    </section>
  );
}
