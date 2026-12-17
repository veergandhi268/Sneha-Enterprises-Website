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

  const heroRef = useRef<HTMLElement>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const expRef = useRef<HTMLElement>(null);
  const expCanvasRef = useRef<HTMLCanvasElement>(null);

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

  // 3D Solar System Matrix Canvas (paused when hero scrolls out of viewport)
  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = heroCanvasRef.current;
    if (!heroEl || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let rotX = 0.4;
    let rotY = 0;
    let targetRotX = 0.4;
    let targetRotY = 0;
    let time = 0;
    let rafId = 0;
    let visible = true;

    interface Planet {
      r: number;
      speed: number;
      size: number;
      color: string;
      glow: string;
      angle: number;
      hasMoon: boolean;
      moonDist?: number;
      ring?: boolean;
    }

    const clickSparks: Array<{ x: number; y: number; vx: number; vy: number; alpha: number; r: number }> = [];
    let planets: Planet[] = [];

    const initPlanets = () => {
      const isMobileView = W < 768;
      const maxR = isMobileView ? Math.min(W * 0.42, H * 0.38, 660) : Math.min(W * 0.45, 660);
      const sf = isMobileView ? 0.75 : 1.0;
      planets = [
        { r: maxR * 0.14, speed: 0.026, size: 5 * sf, color: '#f5eecc', glow: '#f5eecc', angle: 0, hasMoon: false },
        { r: maxR * 0.25, speed: 0.02, size: 8 * sf, color: '#ffe89c', glow: '#e5c158', angle: 1.1, hasMoon: false },
        { r: maxR * 0.36, speed: 0.015, size: 9 * sf, color: '#ffffff', glow: '#e5c158', angle: 2.3, hasMoon: true, moonDist: isMobileView ? 12 : 16 },
        { r: maxR * 0.48, speed: 0.012, size: 7 * sf, color: '#ffb366', glow: '#ffb366', angle: 3.7, hasMoon: false },
        { r: maxR * 0.61, speed: 0.008, size: 14 * sf, color: '#ffd700', glow: '#ffd700', angle: 4.8, hasMoon: true, moonDist: isMobileView ? 16 : 24 },
        { r: maxR * 0.74, speed: 0.006, size: 12 * sf, color: '#e5c158', glow: '#e5c158', angle: 0.5, hasMoon: true, moonDist: isMobileView ? 14 : 20, ring: true },
        { r: maxR * 0.87, speed: 0.004, size: 10 * sf, color: '#d4f5f5', glow: '#d4f5f5', angle: 2.1, hasMoon: false, ring: true },
        { r: maxR * 1.0, speed: 0.0028, size: 10 * sf, color: '#a6dbff', glow: '#a6dbff', angle: 5.2, hasMoon: false },
      ];
    };

    const resize = () => {
      W = canvas.width = canvas.offsetWidth || window.innerWidth;
      H = canvas.height = canvas.offsetHeight || 600;
      initPlanets();
    };
    resize();

    const starCount = window.innerWidth < 768 ? 45 : 120;
    const stars = Array.from({ length: starCount }, () => ({
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 900,
      z: (Math.random() - 0.5) * 600,
      size: Math.random() * 2 + 0.6,
      alpha: Math.random() * 0.7 + 0.3,
    }));

    const project = (x: number, y: number, z: number, rX: number, rY: number) => {
      const cosX = Math.cos(rX);
      const sinX = Math.sin(rX);
      const cosY = Math.cos(rY);
      const sinY = Math.sin(rY);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;
      const scale = 450 / (450 + z2 + 350);
      return { sx: W / 2 + x1 * scale, sy: H / 2 + y2 * scale, z: z2, scale };
    };

    const updateTilt = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      targetRotY = (clientX - rect.left - W / 2) * 0.0015;
      targetRotX = 0.4 - (clientY - rect.top - H / 2) * 0.0015;
    };

    const onMouseMove = (e: MouseEvent) => updateTilt(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updateTilt(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onLeave = () => {
      targetRotX = 0.4;
      targetRotY = 0;
    };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      for (let s = 0; s < 25; s += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 8 + 2;
        clickSparks.push({ x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, alpha: 1.0, r: Math.random() * 3.5 + 1 });
      }
    };

    const draw = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      time += 0.015;
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      const cx = W / 2;
      const cy = H / 2;
      const sunGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 450);
      sunGrad.addColorStop(0, 'rgba(212, 175, 55, 0.18)');
      sunGrad.addColorStop(0.3, 'rgba(180, 140, 30, 0.08)');
      sunGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, W, H);

      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(229, 193, 88, 0.75)';
      ctx.fill();

      for (let k = clickSparks.length - 1; k >= 0; k -= 1) {
        const sp = clickSparks[k];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.94;
        sp.vy *= 0.94;
        sp.alpha -= 0.022;
        if (sp.alpha <= 0) {
          clickSparks.splice(k, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 240, 180, ${sp.alpha})`;
        ctx.fill();
      }

      stars.forEach((st) => {
        const p = project(st.x, st.y, st.z, rotX * 0.3, rotY * 0.3);
        if (p.scale <= 0) return;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, st.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 200, ${st.alpha * p.scale})`;
        ctx.fill();
      });

      planets.forEach((pData) => {
        pData.angle += pData.speed;
        ctx.beginPath();
        const steps = 60;
        let avgZ = 0;
        for (let i = 0; i <= steps; i += 1) {
          const th = ((Math.PI * 2) / steps) * i;
          const proj = project(Math.cos(th) * pData.r, 0, Math.sin(th) * pData.r, rotX, rotY);
          avgZ += proj.z;
          if (i === 0) ctx.moveTo(proj.sx, proj.sy);
          else ctx.lineTo(proj.sx, proj.sy);
        }
        avgZ /= steps;
        const ringAlpha = Math.max(0.12, Math.min(0.55, (avgZ + 400) / 800));
        ctx.strokeStyle = `rgba(229, 193, 88, ${ringAlpha})`;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([8, 8]);
        ctx.stroke();
        ctx.setLineDash([]);

        const px = Math.cos(pData.angle) * pData.r;
        const pz = Math.sin(pData.angle) * pData.r;
        const pp = project(px, 0, pz, rotX, rotY);

        if (pData.ring) {
          ctx.beginPath();
          ctx.ellipse(pp.sx, pp.sy, pp.scale * pData.size * 2.2, pp.scale * pData.size * 0.7, Math.PI / 6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 235, 170, ${ringAlpha * 1.5})`;
          ctx.lineWidth = 2 * pp.scale;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pp.sx, pp.sy, pData.size * pp.scale, 0, Math.PI * 2);
        ctx.fillStyle = pData.color;
        ctx.fill();

        if (pData.hasMoon && pData.moonDist) {
          const ma = time * 3 + pData.angle * 2;
          const mp = project(px + Math.cos(ma) * pData.moonDist, 0, pz + Math.sin(ma) * pData.moonDist, rotX, rotY);
          ctx.beginPath();
          ctx.arc(mp.sx, mp.sy, 2.5 * mp.scale, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      });

      rafId = window.requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) {
            window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(draw);
          }
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(heroEl);

    window.addEventListener('resize', resize);
    heroEl.addEventListener('mousemove', onMouseMove);
    heroEl.addEventListener('touchmove', onTouchMove, { passive: true });
    heroEl.addEventListener('mouseleave', onLeave);
    heroEl.addEventListener('touchend', onLeave);
    heroEl.addEventListener('click', onClick);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      heroEl.removeEventListener('mousemove', onMouseMove);
      heroEl.removeEventListener('touchmove', onTouchMove);
      heroEl.removeEventListener('mouseleave', onLeave);
      heroEl.removeEventListener('touchend', onLeave);
      heroEl.removeEventListener('click', onClick);
    };
  }, []);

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

      <section className="portfolio-hero" ref={heroRef}>
        <canvas id="liquid-gold-canvas" ref={heroCanvasRef} />
        <div className="hero-glow-spotlight" />
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" /> 25 Years of Creative Excellence &bull; Portfolio
          </div>
          <h1 className="hero-title">
            Transforming Vision Into
            <br />
            <span className="gold-gradient">Iconic Legacies</span>
          </h1>
          <p className="hero-subtitle">
            A curated archive of 25 years of luxury branding, architectural literature, high-impact digital experiences,
            and bespoke advertising creations.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-num">25+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">1000+</div>
              <div className="stat-label">Satisfied Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">1000+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">100%</div>
              <div className="stat-label">Custom Strategy</div>
            </div>
          </div>
        </div>
      </section>

      <div className="filter-section">
        <div className="filter-container">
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

      <section className="portfolio-section">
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
                '1000+ Satisfied Clients',
                '1000+ Projects Delivered',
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
