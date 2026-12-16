import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { FloatingSocial } from '@/components/FloatingSocial';
import { Footer } from '@/components/Footer';
import { ParticleField } from '@/components/ParticleField';
import { SITE_INFO } from '@/data/site';
import { useSeoMeta } from '@/hooks/useSeoMeta';
import { useViewportVideo } from '@/hooks/useViewportVideo';
import '@/styles/about.css';

const ABOUT_SCHEMA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Sneha Enterprises',
  url: 'https://www.snehaenterprises.in/about',
  description: '25+ years of 360-degree advertising, branding, and digital marketing excellence in Mumbai.',
  mainEntity: {
    '@type': 'Organization',
    name: 'Sneha Enterprises',
    url: 'https://www.snehaenterprises.in/',
    logo: 'https://www.snehaenterprises.in/assets/images/logo_white_v2.png',
    founder: {
      '@type': 'Person',
      name: 'Tushar Gandhi',
      jobTitle: 'Chairman & Managing Director',
      image: 'https://www.snehaenterprises.in/assets/images/tushar_gandhi.jpg',
      email: 'mailto:tushargandhi@snehaenterprises.in',
      telephone: '+91-9820142199',
    },
    employee: [
      {
        '@type': 'Person',
        name: 'Tushar Gandhi',
        jobTitle: 'Chairman & Managing Director',
        image: 'https://www.snehaenterprises.in/assets/images/tushar_gandhi.jpg',
      },
    ],
  },
};

const STATS = [
  { target: 25, label: 'Years of Excellence' },
  { target: 1000, label: 'Satisfied Clients' },
  { target: 1000, label: 'Projects Delivered' },
  { target: 360, label: 'Degree Solutions' },
] as const;

const MILESTONES = [
  {
    year: '2001',
    title: 'The Beginning',
    desc: 'Sneha Enterprises was founded in Borivali, Mumbai, with a vision to redefine 360-degree advertising through creativity and a client-first approach.',
  },
  {
    year: '2007',
    title: 'Expansion into Print & Outdoor',
    desc: 'Established partnerships with major print publications and outdoor media houses, becoming a go-to agency for billboard and transit advertising across Mumbai.',
  },
  {
    year: '2014',
    title: 'Digital Transformation',
    desc: 'Launched our dedicated digital marketing division, embracing social media, performance marketing, and modern digital branding.',
  },
  {
    year: '2020',
    title: '1000+ Clients Milestone',
    desc: 'Crossed the landmark of serving 1000+ satisfied clients, including leading brands like Sony, Tanishq, Big Bazaar, Croma, and Tata Sky.',
  },
  {
    year: '2026',
    title: '25 Years of Excellence',
    desc: 'Celebrating 25 years of accelerating brands with impactful creativity — now powered by AI-driven insights and next-generation marketing tools.',
  },
] as const;

export function AboutPage() {
  useSeoMeta({
    title: 'About Us | Sneha Enterprises',
    description:
      'Learn about Sneha Enterprises — 25+ years of 360-degree advertising, branding, and digital marketing excellence in Mumbai. Led by Chairman & Managing Director Tushar Gandhi.',
    canonicalUrl: 'https://www.snehaenterprises.in/about',
    schemaJson: ABOUT_SCHEMA,
  });

  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const wavesCanvasRef = useRef<HTMLCanvasElement>(null);
  const storyVideoRef = useRef<HTMLVideoElement>(null);
  const statsRef = useRef<HTMLElement>(null);

  const [statCounts, setStatCounts] = useState<number[]>([0, 0, 0, 0]);

  useViewportVideo(storyVideoRef, { restartOnEnter: true, threshold: 0.25 });

  // Stardust wave hero canvas (paused when hero leaves viewport)
  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = wavesCanvasRef.current;
    if (!heroEl || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let time = 0;
    let rafId = 0;
    let visible = true;

    interface StarParticle {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      baseAlpha: number;
      phase: number;
      popSpeed: number;
      isFlareStar: boolean;
      color: string;
    }

    let particles: StarParticle[] = [];

    const initParticles = (count: number) => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 2.0 + 0.4,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        baseAlpha: Math.random() * 0.7 + 0.2,
        phase: Math.random() * Math.PI * 2,
        popSpeed: Math.random() * 0.035 + 0.015,
        isFlareStar: Math.random() < 0.2,
        color: Math.random() > 0.35 ? '#ffffff' : Math.random() > 0.5 ? '#e5c158' : '#ffd700',
      }));
    };

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = heroEl.offsetHeight || window.innerHeight;
      initParticles(window.innerWidth < 768 ? 220 : 480);
    };
    resize();

    const draw4PointStar = (x: number, y: number, size: number, alpha: number, color: string) => {
      ctx.save();
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.fillRect(x - 0.75, y - size, 1.5, size * 2);
      ctx.fillRect(x - size, y - 0.75, size * 2, 1.5);
      ctx.restore();
    };

    const draw = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      time += 0.018;

      const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, Math.max(W, H) * 0.6);
      bgGrad.addColorStop(0, 'rgba(212, 175, 55, 0.18)');
      bgGrad.addColorStop(0.5, 'rgba(20, 13, 2, 0.4)');
      bgGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.phase += p.popSpeed;
        p.x += p.vx + Math.sin(time + p.phase) * 0.25;
        p.y += p.vy + Math.cos(time + p.phase) * 0.25;
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;

        const popFactor = 0.5 + 0.5 * Math.sin(p.phase);
        const renderR = p.r * (0.6 + popFactor * 0.7);
        ctx.beginPath();
        ctx.arc(p.x, p.y, renderR, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.isFlareStar && popFactor > 0.85) {
          const flareAlpha = ((popFactor - 0.85) / 0.15) * p.baseAlpha;
          draw4PointStar(p.x, p.y, renderR * 4, flareAlpha, p.color);
        }
      }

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

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Scroll Reveal + Stats Animated Counter
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const cards = root.querySelectorAll<HTMLElement>('.value-card');
    cards.forEach((c, i) => {
      c.style.transitionDelay = `${i * 0.15}s`;
    });
    const tlItems = root.querySelectorAll<HTMLElement>('.tl-item');
    tlItems.forEach((t, i) => {
      t.style.transitionDelay = `${i * 0.12}s`;
    });
    const statEls = root.querySelectorAll<HTMLElement>('.stat-item');
    statEls.forEach((s, i) => {
      s.style.transitionDelay = `${i * 0.1}s`;
    });

    const reveals = root.querySelectorAll('.reveal, .reveal-left, .reveal-right, .value-card, .tl-item, .stat-item');
    const revObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => revObserver.observe(el));

    const statsEl = statsRef.current;
    const timers: number[] = [];
    let statsStarted = false;
    let statsObserver: IntersectionObserver | null = null;
    if (statsEl) {
      statsObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !statsStarted) {
              statsStarted = true;
              STATS.forEach((stat, idx) => {
                const step = Math.ceil(stat.target / 60);
                let current = 0;
                const timer = window.setInterval(() => {
                  current += step;
                  if (current >= stat.target) {
                    current = stat.target;
                    window.clearInterval(timer);
                  }
                  setStatCounts((prev) => {
                    const next = [...prev];
                    next[idx] = current;
                    return next;
                  });
                }, 30);
                timers.push(timer);
              });
              statsObserver?.disconnect();
            }
          }
        },
        { threshold: 0.4 }
      );
      statsObserver.observe(statsEl);
    }

    return () => {
      revObserver.disconnect();
      statsObserver?.disconnect();
      timers.forEach((t) => window.clearInterval(t));
    };
  }, []);

  return (
    <div className="page-about" ref={pageRef}>
      <ParticleField />
      <FloatingSocial visible />
      <Navbar visible />

      <section className="hero" ref={heroRef}>
        <canvas id="about-waves-canvas" ref={wavesCanvasRef} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">Our Story</span>
            <span className="eyebrow-line" />
          </div>
          <h1 className="hero-title">
            Crafting <span className="gold">Iconic Brands</span>
            <br />
            Since 2001
          </h1>
        </div>
      </section>

      <section className="story-section section-wrapper section-pad">
        <div className="story-grid">
          <div className="reveal-left">
            <div className="story-video-wrap">
              <video
                ref={storyVideoRef}
                className="story-video"
                id="storyVideo"
                muted
                playsInline
                loop
                autoPlay
                preload="metadata"
                poster="/assets/images/story_video_poster.jpg"
                onClick={() => {
                  const vid = storyVideoRef.current;
                  if (!vid) return;
                  if (vid.paused) vid.play().catch(() => {});
                  else vid.pause();
                }}
              >
                <source src="/assets/images/Sneha website final.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
          <div className="story-text reveal-right">
            <div className="section-eyebrow">
              <span className="line" />
              <span className="label">Who We Are</span>
            </div>
            <h2 className="section-heading">
              A Legacy of
              <br />
              Creative Excellence
            </h2>
            <p>
              Sneha Enterprises is a full-service, 360-degree advertising firm founded in 2001 in Mumbai. Over 25
              remarkable years, we have evolved from a traditional mainline agency into a powerhouse of integrated
              marketing — blending the best of classic advertising with cutting-edge digital solutions.
            </p>
            <p>
              We are not restricted to any particular vertical. From real estate giants and FMCG leaders to tech startups
              and luxury brands, our portfolio spans every industry. We believe every brand has a unique story — and we
              are here to tell it in the most impactful way possible.
            </p>
          </div>
        </div>
      </section>

      <section className="stats-bar section-wrapper" ref={statsRef}>
        <div className="stats-grid">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className="stat-item">
              <div className="stat-number">{statCounts[idx]}+</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="leadership-section section-wrapper section-pad" id="leadership">
        <div className="leadership-container">
          <div className="leadership-header reveal">
            <div className="section-eyebrow eyebrow-center">
              <span className="line" />
              <span className="label">Visionary Leadership</span>
              <span className="line" />
            </div>
            <h2 className="section-heading">
              The Vision Behind <span className="gold">25 Years</span> of Excellence
            </h2>
          </div>

          <div className="leadership-showcase-card reveal">
            <div className="card-glow-halo" />

            <div className="leadership-content-side">
              <h3 className="cmd-name">Tushar Gandhi</h3>
              <p className="cmd-role-descriptor">Founder, Chairman &amp; Managing Director</p>

              <div className="leadership-quote-card">
                <div className="quote-icon">“</div>
                <blockquote className="quote-body">
                  Advertising is not simply about visibility — it is the high art of shaping perception, earning lasting
                  trust and building brand legacies that endure for generations.
                </blockquote>
              </div>

              <div className="leadership-bio">
                <p>
                  For more than 25 years, <strong>Mr. Tushar Gandhi</strong> has guided Sneha Enterprises with
                  unwavering creative conviction and astute commercial vision. From pioneering innovative mainline
                  advertising campaigns to steering multi-channel digital transformations, his leadership has cemented
                  the agency&apos;s standing as a trusted partner for India&apos;s leading enterprises, real estate pioneers and
                  luxury brands.
                </p>
                <p>
                  Under his direction, Sneha Enterprises operates on a client-first philosophy: fusing bold artistic
                  expression with precise strategic execution to deliver measurable, monumental impact.
                </p>
              </div>

              <div className="leadership-pillars">
                <div className="pillar-box">
                  <div className="pillar-num">25+</div>
                  <div className="pillar-txt">Years of Visionary Leadership</div>
                </div>
                <div className="pillar-box">
                  <div className="pillar-num">1000+</div>
                  <div className="pillar-txt">Brand Campaigns Directed</div>
                </div>
                <div className="pillar-box">
                  <div className="pillar-num">360°</div>
                  <div className="pillar-txt">Integrated Creative Mastery</div>
                </div>
              </div>

              <div className="leadership-actions">
                <a
                  href={`mailto:${SITE_INFO.chairmanEmail}`}
                  className="lead-btn lead-btn-primary"
                  aria-label="Email Chairman Tushar Gandhi"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>Write to Chairman&apos;s Desk</span>
                </a>
                <a href={SITE_INFO.phoneHref} className="lead-btn lead-btn-outline" aria-label="Call Chairman's Office">
                  <svg viewBox="0 0 24 24">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>{SITE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section section-wrapper section-pad">
        <div className="values-header">
          <div className="section-eyebrow">
            <span className="line" />
            <span className="label">Our Commands</span>
            <span className="line" />
          </div>
          <h2 className="section-heading">
            While some have a vision and mission,
            <br />
            <span style={{ color: 'var(--gold)' }}>We follow our commands.</span>
          </h2>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <h3 className="value-title">
              Creativity is
              <br />
              Our Currency
            </h3>
            <p className="value-desc">
              We love what we do. We exist for the joy of creating — crafting ideas that move people, stir emotions, and
              build brands that last generations.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <svg viewBox="0 0 24 24">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <h3 className="value-title">
              Continuous
              <br />
              Learning
            </h3>
            <p className="value-desc">
              A mindset of learning is more than talent. We constantly evolve — studying trends, mastering new platforms,
              and pushing beyond the boundaries of what&apos;s possible.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <h3 className="value-title">
              Client Success
              <br />
              is Our Reward
            </h3>
            <p className="value-desc">
              Our success is strongly related to the success of our clients. When your brand grows, when your audience
              connects — that&apos;s the reward that drives us forward.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section-wrapper section-pad"
        style={{ background: 'linear-gradient(180deg, var(--bg) 0%, rgba(42,21,8,0.3) 100%)', overflow: 'hidden' }}
      >
        <div className="innovative-services-grid">
          <div className="reveal-left">
            <h2 className="section-heading">
              <span style={{ color: 'var(--gold)' }}>
                The entire range of
                <br />
                innovative services
              </span>
              <br />
              that impact decisions
              <br />
              and perception
            </h2>
          </div>
          <div className="reveal-right results-box">
            <div className="section-eyebrow eyebrow-center">
              <span className="line" />
              <span className="label">Results Driven</span>
              <span className="line" />
            </div>
            <p className="results-statement-p">
              More than an agency of promises,
              <br />
              <strong style={{ color: 'var(--gold)', fontWeight: 600 }}>we&apos;re an agency of results.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="timeline-section section-wrapper section-pad">
        <div className="timeline-header">
          <div className="section-eyebrow">
            <span className="line" />
            <span className="label">Our Journey</span>
            <span className="line" />
          </div>
          <h2 className="section-heading">Milestones That Define Us</h2>
        </div>
        <div className="timeline">
          {MILESTONES.map((item) => (
            <div key={item.year} className="tl-item">
              <div className="tl-dot" />
              <div className="tl-year">{item.year}</div>
              <div className="tl-title">{item.title}</div>
              <div className="tl-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section section-wrapper section-pad">
        <div className="section-eyebrow">
          <span className="line" />
          <span className="label">Let&apos;s Connect</span>
          <span className="line" />
        </div>
        <h2 className="cta-title">
          Ready to <span className="gold">Elevate</span> Your Brand?
        </h2>
        <p className="cta-desc">
          Whether you&apos;re launching something new or reimagining an iconic brand — we&apos;re ready to bring your
          vision to life.
        </p>
        <Link to="/contact" className="cta-btn">
          Get In Touch
          <svg viewBox="0 0 24 24">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </section>

      <Footer />
    </div>
  );
}
export default AboutPage;
