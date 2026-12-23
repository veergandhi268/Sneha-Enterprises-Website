import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CLIENT_LOGOS } from '@/data/clients';
import { PROJECTS, PROJECTS_BY_SLUG } from '@/data/projects';
import { Navbar } from '@/components/Navbar';
import { FloatingSocial } from '@/components/FloatingSocial';
import { Footer } from '@/components/Footer';
import { ProjectModal } from '@/components/ProjectModal';
import { HOME_SCHEMA, useSeoMeta } from '@/hooks/useSeoMeta';
import { useViewportVideo } from '@/hooks/useViewportVideo';
import '@/styles/home.css';

const HOME_PROJECTS = PROJECTS.slice(0, 6);

const WHY_CHOOSE_ITEMS = [
  'Highest Success Rates',
  '500+ Satisfied Clients',
  '500+ Projects Delivered',
  'A to Z creative solutions',
] as const;

export function HomePage() {
  useSeoMeta({
    title: 'Sneha Enterprises — 360° Creative Advertising & Branding Agency',
    description:
      'Sneha Enterprises is a premier 360° creative advertising and branding agency with 25+ years of excellence in mainline advertising, digital marketing, web design, and media production in Mumbai.',
    canonicalUrl: 'https://www.snehaenterprises.in/',
    schemaJson: HOME_SCHEMA,
  });

  const heroSectionRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const midVideoRef = useRef<HTMLVideoElement>(null);
  const wcuRef = useRef<HTMLDivElement>(null);
  const clientsSectionRef = useRef<HTMLElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const projectsGridRef = useRef<HTMLDivElement>(null);
  const skippedInMobileRef = useRef(false);
  const tapTimerRef = useRef<number | null>(null);

  const [heroRevealed, setHeroRevealed] = useState(false);
  const [wcuVisible, setWcuVisible] = useState(false);
  const [activeTapKey, setActiveTapKey] = useState<string | null>(null);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const isSmallScreen = () => window.innerWidth < 1250;

  // Pause mid-section video out of viewport and play at 0.70x speed when visible
  useViewportVideo(midVideoRef, { playbackRate: 0.7, threshold: 0.15 });

  // Hero intro video timing + resize + IntersectionObserver viewport pause/resume
  useEffect(() => {
    const video = heroVideoRef.current;
    const heroSection = heroSectionRef.current;
    if (!video) return;

    const revealAll = () => {
      setHeroRevealed(true);
    };

    const applyMobileHold = () => {
      skippedInMobileRef.current = true;
      video.pause();
      try {
        video.currentTime = 0.4;
      } catch {
        // Ignore seek errors prior to metadata
      }
      setHeroRevealed(true);
    };

    if (video.paused) {
      video.play().catch(() => {});
    }

    const handleTimeUpdate = () => {
      if (!video.duration) return;
      const progress = video.currentTime / video.duration;

      if (isSmallScreen() && !skippedInMobileRef.current && (video.currentTime >= 6.8 || progress >= 0.68)) {
        applyMobileHold();
        return;
      }

      if (progress >= 0.75 || video.duration - video.currentTime <= 1.5) {
        setHeroRevealed(true);
      }
    };

    const handleEnded = () => {
      if (isSmallScreen()) {
        applyMobileHold();
      } else {
        revealAll();
      }
    };

    const handleResize = () => {
      if (!isSmallScreen()) {
        skippedInMobileRef.current = false;
        if (video.paused && video.duration && video.currentTime < video.duration - 0.5) {
          video.play().catch(() => {});
        }
      } else if (!skippedInMobileRef.current) {
        applyMobileHold();
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    window.addEventListener('resize', handleResize);

    // Pause hero video when scrolled away to preserve 60fps scroll performance
    let heroObserver: IntersectionObserver | null = null;
    if (heroSection) {
      heroObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              video.pause();
            } else if (!skippedInMobileRef.current && (!video.duration || video.currentTime < video.duration - 0.2)) {
              video.play().catch(() => {});
            }
          }
        },
        { threshold: 0.1 }
      );
      heroObserver.observe(heroSection);
    }

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      window.removeEventListener('resize', handleResize);
      heroObserver?.disconnect();
    };
  }, []);

  // Why Choose Us reveal
  useEffect(() => {
    const el = wcuRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setWcuVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Start client marquee fresh from beginning on viewport entry without layout reflow
  useEffect(() => {
    const section = clientsSectionRef.current;
    const track = marqueeTrackRef.current;
    if (!section || !track) return;

    const resetAndPlay = () => {
      if (typeof track.getAnimations === 'function') {
        const anims = track.getAnimations();
        if (anims.length > 0) {
          anims.forEach((a) => {
            a.currentTime = 0;
            a.play();
          });
          return;
        }
      }
      track.style.animationPlayState = 'running';
    };

    const pauseAndRewind = () => {
      if (typeof track.getAnimations === 'function') {
        const anims = track.getAnimations();
        if (anims.length > 0) {
          anims.forEach((a) => {
            a.pause();
            a.currentTime = 0;
          });
          return;
        }
      }
      track.style.animationPlayState = 'paused';
    };

    pauseAndRewind();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            resetAndPlay();
          } else {
            pauseAndRewind();
          }
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Featured home project cards staggered reveal
  useEffect(() => {
    const grid = projectsGridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.hp-card'));
    if (cards.length === 0) return;

    const timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            const slug = target.dataset.slug;
            const idx = cards.indexOf(target);
            const delay = (idx % 3) * 150;
            const id = window.setTimeout(() => {
              if (slug) {
                setRevealedCards((prev) => ({ ...prev, [slug]: true }));
              }
            }, delay);
            timers.push(id);
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.1 }
    );

    cards.forEach((c) => observer.observe(c));
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleMarqueeTap = useCallback((key: string) => {
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    setActiveTapKey(key);
    tapTimerRef.current = window.setTimeout(() => {
      setActiveTapKey(null);
      tapTimerRef.current = null;
    }, 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const activeModalProject = selectedSlug ? (PROJECTS_BY_SLUG[selectedSlug] ?? null) : null;

  return (
    <div className="page-home">
      <FloatingSocial visible={heroRevealed} />
      <Navbar visible={heroRevealed} />

      {/* ══════════ HERO VIDEO SECTION ══════════ */}
      <div className="video-section" ref={heroSectionRef}>
        <video
          ref={heroVideoRef}
          id="intro-video"
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/assets/images/video_first_frame.jpg"
        >
          <source src="/assets/images/Sneha enterprises home page.mp4" type="video/mp4" />
        </video>

        <div className={`home-mobile-hero-overlay${heroRevealed ? ' is-visible' : ''}`} aria-hidden="true">
          <picture className="home-hero-overlay-picture">
            <source media="(max-width: 900px) and (orientation: portrait)" srcSet="/assets/images/home_hero_mobile.jpg?v=20261220" />
            <img
              src="/assets/images/home_hero_tablet.jpg?v=20261220"
              alt="Sneha Enterprises 360° Creative Studio Showcase"
              className="home-hero-overlay-photo"
              loading="eager"
              decoding="async"
            />
          </picture>
          <div className="home-hero-overlay-scrim" />
        </div>

        <div className={`final-content${heroRevealed ? ' visible' : ''}`} id="final-content">
          <div className="hero-eyebrow-pill">
            <span className="pill-dot" />
            <span className="pill-text">360° CREATIVE ARCHITECTURE</span>
            <span className="pill-sparkle">✦</span>
          </div>
          <h3>
            Accelerating Brands
            <br />
            <span className="gold-gradient-text">With Impactful Creativity</span>
          </h3>
          <p>
            Sneha Enterprises is a premier 360° creative advertising and branding agency with 25+ years of excellence in
            mainline advertising, digital marketing, web design, and media production in Mumbai.
          </p>
          <div className="hero-quick-stats">
            <div className="hqs-item">
              <span className="hqs-num">25+</span>
              <span className="hqs-label">Years Legacy</span>
            </div>
            <div className="hqs-divider" />
            <div className="hqs-item">
              <span className="hqs-num">500+</span>
              <span className="hqs-label">Projects Delivered</span>
            </div>
            <div className="hqs-divider" />
            <div className="hqs-item">
              <span className="hqs-num">360°</span>
              <span className="hqs-label">Solutions</span>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/portfolio" className="btn btn-showcase">
              <span>Work Showcase</span>
              <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
            <Link to="/services" className="btn btn-subtle">
              Our Services
            </Link>
          </div>
        </div>

        <div className={`hero-scroll-indicator${heroRevealed ? ' visible' : ''}`} id="hero-scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          <span className="scroll-label">EXPLORE MORE</span>
        </div>
      </div>

      {/* ══════════ TRUSTED BY CLIENT MARQUEE ══════════ */}
      <section className="clients-section" ref={clientsSectionRef}>
        <h2>Trusted By</h2>
        <div className="marquee-container">
          <div className="marquee-track" ref={marqueeTrackRef}>
            {CLIENT_LOGOS.map((client, idx) => {
              const key = `s1-${idx}-${client.alt}`;
              return (
                <img
                  key={key}
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                  tabIndex={0}
                  role="button"
                  className={activeTapKey === key ? 'tapped-white' : undefined}
                  onPointerDown={() => handleMarqueeTap(key)}
                  onClick={() => handleMarqueeTap(key)}
                />
              );
            })}
            {CLIENT_LOGOS.map((client, idx) => {
              const key = `s2-${idx}-${client.alt}`;
              return (
                <img
                  key={key}
                  src={client.src}
                  alt={client.alt}
                  loading="lazy"
                  decoding="async"
                  tabIndex={0}
                  role="button"
                  aria-hidden="true"
                  className={activeTapKey === key ? 'tapped-white' : undefined}
                  onPointerDown={() => handleMarqueeTap(key)}
                  onClick={() => handleMarqueeTap(key)}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ WHY CHOOSE US SECTION ══════════ */}
      <section className="why-choose-us">
        <div className={`wcu-container${wcuVisible ? ' visible' : ''}`} ref={wcuRef}>
          <div className="wcu-left">
            <div className="experience-typography">
              <div className="number-container">
                <div className="starburst-aura" />
                <div className="ambient-orb orb-1" />
                <div className="ambient-orb orb-2" />
                <div className="big-number">25</div>
              </div>

              <div className="gold-particle p1" />
              <div className="gold-particle p2" />
              <div className="gold-particle p3" />
              <div className="gold-particle p4" />
              <div className="gold-particle p5" />

              <div className="sparkle-trail s1" />
              <div className="sparkle-trail s2" />
              <div className="sparkle-trail s3" />

              <div className="text-stack">
                <span className="word-years">Years of</span>
                <span className="word-exp">Experience</span>
              </div>
            </div>
          </div>

          <div className="wcu-right">
            <p className="wcu-desc">
              A 25-year 360° advertising firm delivering mainline, digital, and AI brand solutions across every vertical.
            </p>
            <h3 className="wcu-subtitle">More reason to choose us.</h3>
            <ul className="wcu-list">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <li key={item}>
                  <div className="check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ══════════ MID SECTION VIDEO SHOWCASE ══════════ */}
      <section className="video-showcase-sec" id="frame-scroll">
        <video
          ref={midVideoRef}
          id="midSectionVideo"
          src="/assets/images/sneha_website_mid_section.mp4"
          poster="/assets/images/mid_section_poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      </section>

      {/* ══════════ FEATURED WORKS SHOWCASE ══════════ */}
      <section className="home-projects-sec" id="projects-showcase">
        <div className="hp-header">
          <span className="hp-tag">✦ Selected Creative Works</span>
          <h2 className="hp-title">25 Years Of Impactful Brand Architecture</h2>
          <p className="hp-subtitle">
            Selected works across pharma, real estate, travel, and luxury jewellery.
          </p>
        </div>

        <div className="hp-grid" ref={projectsGridRef}>
          {HOME_PROJECTS.map((project, idx) => (
            <div
              key={project.slug}
              className={`hp-card hp-reveal-init${revealedCards[project.slug] ? ' hp-revealed' : ''}`}
              data-slug={project.slug}
              role="button"
              tabIndex={0}
              aria-label={`View Project #${idx + 1}: ${project.title}`}
              onClick={() => setSelectedSlug(project.slug)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedSlug(project.slug);
                }
              }}
            >
              <div className={`hp-card-media${project.brandLogo ? ' has-brand-by' : ''}`}>
                <span className="hp-seq-badge">#{String(idx + 1).padStart(2, '0')}</span>
                {project.brandLogo ? (
                  <>
                    <div className="hp-thumb-wrap">
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className={`hp-card-img${project.thumbMode === 'logo' ? ' thumb-logo' : ''}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="hp-brand-by-strip">
                      <span className="brand-by-label">Project by</span>
                      <span className="brand-by-chip">
                        <img
                          src={project.brandLogo}
                          alt={`${project.client} logo`}
                          className="brand-by-mini-logo"
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="brand-by-name">{project.client}</span>
                      </span>
                    </div>
                  </>
                ) : (
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className={`hp-card-img${project.thumbMode === 'logo' ? ' thumb-logo' : ''}`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
              <div className="hp-card-body">
                <h3 className="hp-card-title">{project.title}</h3>
                <div className="hp-work-pills">
                  {project.workDone.slice(0, 3).map((pill) => (
                    <span key={pill} className="hp-pill">
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="hp-btn">View Project #{idx + 1} Showcase &rarr;</div>
              </div>
            </div>
          ))}
        </div>

        <div className="hp-cta-bar">
          <Link to="/portfolio" className="hp-cta-btn">
            View All {PROJECTS.length}+ Portfolio Works &rarr;
          </Link>
        </div>
      </section>

      <Footer />

      <ProjectModal
        project={activeModalProject}
        onSelectSlug={(slug) => setSelectedSlug(slug)}
        onClose={() => setSelectedSlug(null)}
        showSequenceNav
      />
    </div>
  );
}
export default HomePage;
