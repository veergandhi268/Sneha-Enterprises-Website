import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS, PROJECTS_BY_SLUG, type PortfolioCategory } from '@/data/projects';
import { Navbar } from '@/components/Navbar';
import { FloatingSocial } from '@/components/FloatingSocial';
import { Footer } from '@/components/Footer';
import { ProjectModal } from '@/components/ProjectModal';
import { useSeoMeta } from '@/hooks/useSeoMeta';
import '@/styles/portfolio.css';

interface FilterButtonConfig {
  readonly category: PortfolioCategory | 'luxury';
  readonly label: string;
}

const FILTER_BUTTONS: readonly FilterButtonConfig[] = [
  { category: 'all', label: 'All Projects' },
  { category: 'real-estate', label: 'Real Estate & Living' },
  { category: 'luxury', label: 'Luxury & Fine Jewelry' },
  { category: 'corporate', label: 'Corporate & Pharma' },
  { category: 'exhibition', label: 'Exhibition Stalls' },
  { category: 'print-digital', label: 'Print & Campaigns' },
];

export function PortfolioPage() {
  useSeoMeta({
    title: 'Portfolio | Sneha Enterprises — Selected Works',
    description:
      'Explore selected works, luxury branding, print design, web development, and digital marketing portfolios by Sneha Enterprises. 25+ years of creative excellence.',
    canonicalUrl: 'https://www.snehaenterprises.in/portfolio',
  });

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hashSlug = window.location.hash.replace('#', '');
      return PROJECTS_BY_SLUG[hashSlug] ? hashSlug : null;
    }
    return null;
  });
  const [expCount, setExpCount] = useState(0);

  const expRef = useRef<HTMLElement>(null);
  const expCanvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<HTMLElement>(null);

  const openModal = (slug: string) => {
    if (!PROJECTS_BY_SLUG[slug]) return;
    setSelectedSlug(slug);
    if (window.history?.replaceState) {
      window.history.replaceState(null, '', `#${slug}`);
    }
  };

  const closeModal = () => {
    setSelectedSlug(null);
    if (window.history?.replaceState && window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  useEffect(() => {
    const syncFromHash = () => {
      const hashSlug = window.location.hash.replace('#', '');
      setSelectedSlug(hashSlug && PROJECTS_BY_SLUG[hashSlug] ? hashSlug : null);
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return PROJECTS.map((project, originalIdx) => ({ project, originalIdx })).filter(({ project }) => {
      const cats = project.filterCategories as readonly string[];
      const matchesCat = activeCategory === 'all' || cats.includes(activeCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.workDone.some((w) => w.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  // Experience Particle Canvas + 0 -> 25 counter triggered via IntersectionObserver
  useEffect(() => {
    const expSec = expRef.current;
    const canvas = expCanvasRef.current;
    if (!expSec || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let rafId = 0;
    let visible = false;
    let counted = false;
    let counterTimer: number | null = null;

    const resize = () => {
      W = canvas.width = expSec.offsetWidth;
      H = canvas.height = expSec.offsetHeight;
    };
    resize();

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(Math.random() * 0.45 + 0.2),
      alpha: Math.random() * 0.65 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));

    const drawExp = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      const expGrad = ctx.createRadialGradient(W * 0.25, H * 0.5, 10, W * 0.25, H * 0.5, 320);
      expGrad.addColorStop(0, 'rgba(229, 193, 88, 0.20)');
      expGrad.addColorStop(0.5, 'rgba(212, 175, 55, 0.07)');
      expGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = expGrad;
      ctx.fillRect(0, 0, W, H);

      particles.forEach((p) => {
        p.phase += 0.025;
        p.x += p.vx + Math.sin(p.phase) * 0.35;
        p.y += p.vy;
        if (p.y < -10) p.y = H + 10;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 235, 170, ${p.alpha * (0.6 + 0.4 * Math.sin(p.phase))})`;
        ctx.fill();
      });

      rafId = window.requestAnimationFrame(drawExp);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) {
            window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(drawExp);
            if (!counted) {
              counted = true;
              let current = 0;
              const target = 25;
              const stepMs = Math.floor(1600 / target);
              counterTimer = window.setInterval(() => {
                current += 1;
                setExpCount(current);
                if (current >= target && counterTimer !== null) {
                  window.clearInterval(counterTimer);
                  counterTimer = null;
                }
              }, stepMs);
            }
          }
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(expSec);
    window.addEventListener('resize', resize);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      if (counterTimer !== null) window.clearInterval(counterTimer);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  const activeModalProject = selectedSlug ? (PROJECTS_BY_SLUG[selectedSlug] ?? null) : null;

  return (
    <div className="page-portfolio">
      <Navbar visible />
      <FloatingSocial visible />

      <section className="portfolio-hero">
        <img
          src="/assets/images/portfolio/portfolio_hero_bg.jpg"
          alt="Sneha Enterprises Creative Advertising and Branding Studio"
          className="hero-bg-photo"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <div className="hero-scrim" />

        <div className="hero-content">
          <div className="hero-breadcrumb">
            <Link to="/">HOME</Link>
            <span className="crumb-sep">/</span>
            <span className="crumb-active">EXECUTIVE PORTFOLIO</span>
          </div>

          <h1 className="hero-title">
            <span className="title-white">TRANSFORMING VISION INTO</span>
            <br />
            <span className="gold-gradient">ICONIC LEGACIES.</span>
          </h1>

          <p className="hero-subtitle">
            A curated archive of 25+ years of luxury branding, architectural literature, exhibition pavilions, and
            high-impact 360° creative executions across India.
          </p>

          <div className="hero-filter-row">
            <div className="filter-buttons">
              {FILTER_BUTTONS.map((btn) => (
                <button
                  key={btn.category}
                  type="button"
                  className={`filter-btn${activeCategory === btn.category ? ' active' : ''}`}
                  onClick={() => setActiveCategory(btn.category)}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <div className="search-box">
              <svg viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                id="project-search"
                placeholder="Search projects, clients or work done..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="hero-stats-band" aria-label="Portfolio Statistics">
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-num">500+</div>
            <div className="stat-label">Projects Delivered</div>
            <div className="stat-caption">Across real estate, pharma, luxury &amp; retail</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">500+</div>
            <div className="stat-label">Satisfied Clients</div>
            <div className="stat-caption">Long-standing enterprise &amp; developer partnerships</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">25+</div>
            <div className="stat-label">Years Experience</div>
            <div className="stat-caption">360° creative &amp; brand architecture since 2001</div>
          </div>
          <div className="stat-item">
            <div className="stat-num">100%</div>
            <div className="stat-label">Custom Strategy</div>
            <div className="stat-caption">Tailored concept-to-execution delivery</div>
          </div>
        </div>
      </section>

      <section className="portfolio-section" ref={gridRef}>
        <div className="section-header">
          <span className="section-tag">67 Projects &bull; Complete Agency Showcase</span>
          <h2 className="section-title">Accelerating Technology &amp; Creativity Together</h2>
        </div>

        <div className="portfolio-grid" id="portfolio-grid">
          {filteredProjects.map(({ project: p, originalIdx }) => {
            const isLogo =
              p.thumbMode === 'logo' || (!p.thumbMode && p.thumbnail.endsWith('.png') && p.slug === 'wockhardt');
            const thumbClass = isLogo ? 'thumb-logo' : 'thumb-photo';
            const numLabel = String(originalIdx + 1).padStart(2, '0');
            const loadingMode = originalIdx < 9 ? 'eager' : 'lazy';
            const clientText = p.brandLogo ? `Project by ${p.client}` : p.client;

            return (
              <div
                key={p.slug}
                className="portfolio-card"
                role="button"
                tabIndex={0}
                onClick={() => openModal(p.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(p.slug);
                  }
                }}
              >
                <div className={`card-img-container${p.brandLogo ? ' has-brand-by' : ''}`}>
                  <span className="card-seq-pill">#{numLabel}</span>
                  {p.brandLogo ? (
                    <>
                      <div className="card-thumb-wrap">
                        <img
                          src={p.thumbnail}
                          alt={`${p.title} - ${p.client}`}
                          className={thumbClass}
                          loading={loadingMode}
                          decoding="async"
                        />
                      </div>
                      <div className="card-brand-by-strip">
                        <span className="brand-by-label">Project by</span>
                        <span className="brand-by-chip">
                          <img
                            src={p.brandLogo}
                            alt={`${p.client} logo`}
                            className="brand-by-mini-logo"
                            loading={loadingMode}
                            decoding="async"
                          />
                          <span className="brand-by-name">{p.client}</span>
                        </span>
                      </div>
                    </>
                  ) : (
                    <img
                      src={p.thumbnail}
                      alt={`${p.title} - ${p.client}`}
                      className={thumbClass}
                      loading={loadingMode}
                      decoding="async"
                    />
                  )}
                </div>

                <div className="card-details-panel">
                  <div className="card-header-line">
                    <h3 className="card-proj-title">{p.title}</h3>
                    <span className="card-client-badge">{clientText}</span>
                  </div>
                  <div className="work-done-container">
                    {p.workDone.map((item) => (
                      <span key={item} className="work-done-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="card-action-bar">
                    <span className="view-case-btn">Explore Project #{originalIdx + 1} &rarr;</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="experience-section" id="exp-section" ref={expRef}>
        <canvas id="exp-gold-canvas" ref={expCanvasRef} />
        <div className="exp-container">
          <div className="exp-left">
            <div className="exp-badge-wrapper">
              <div className="exp-badge-ring" />
              <div className="exp-badge-huge" id="exp-counter">
                {expCount}
              </div>
              <div className="exp-badge-plus">+</div>
            </div>
            <div className="exp-badge-sub">Years of Creative Mastery</div>
          </div>
          <div className="exp-right">
            <p>
              The 25-year-old advertising firm <strong>Sneha Enterprises</strong> offers 360-degree solutions. We are not
              restricted to any particular vertical. Like a new era of marketing solutions, we function as a mainline
              agency and also offer totally digital &amp; AI solutions.
            </p>
            <div className="exp-features">
              {[
                'Highest Success Rates',
                '500+ Satisfied Clients',
                '500+ Projects Delivered',
                'A to Z Creative Solutions',
                'End-to-End Execution',
              ].map((feat) => (
                <div key={feat} className="exp-feature-item">
                  <svg viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2 className="cta-title">Ready To Boost Your Brand?</h2>
        <p className="cta-subtitle">Let&apos;s craft extraordinary experiences and technological innovations together.</p>
        <div className="cta-btn-group">
          <Link to="/contact" className="btn-gold">
            Start A Project &rarr;
          </Link>
          <Link to="/ai" className="btn-outline">
            Explore AI Solutions
          </Link>
        </div>
      </section>

      <Footer />

      <ProjectModal
        project={activeModalProject}
        onSelectSlug={openModal}
        onClose={closeModal}
        showSequenceNav
      />
    </div>
  );
}
export default PortfolioPage;
