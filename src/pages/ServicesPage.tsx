import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { FloatingSocial } from '@/components/FloatingSocial';
import { Footer } from '@/components/Footer';
import { useSeoMeta } from '@/hooks/useSeoMeta';
import '@/styles/services.css';

const MARQUEE_TOPICS = [
  'Brand Strategy',
  'Print & Packaging',
  'Generative AI',
  'AI Video & Visuals',
  'Conversational AI',
  'Business Cards',
  'Catalogs & Brochures',
  'Audio Visual Production',
  'UI/UX Design',
  'Websites',
  'Mobile Apps',
  'Digital Marketing',
  'Stall & Exhibition Design',
  'Social Media Reels',
  'Go-to-Market Strategy',
] as const;

interface ServiceItemEntry {
  readonly icon: string;
  readonly text: string;
  readonly desc?: string;
}

interface ServiceSlideEntry {
  readonly id: string;
  readonly num: string;
  readonly theme: 'burgundy' | 'white';
  readonly reverse: boolean;
  readonly image: string;
  readonly alt: string;
  readonly category: string;
  readonly headingLines: readonly [string, string];
  readonly items: readonly ServiceItemEntry[];
  readonly ctaLabel: string;
  readonly ctaTo: string;
}

const SERVICE_SLIDES: readonly ServiceSlideEntry[] = [
  {
    id: 'svc-brand',
    num: '01',
    theme: 'burgundy',
    reverse: false,
    image: '/assets/images/services/S_01.png',
    alt: 'Creative Concept & Brand Strategy — Sneha Enterprises',
    category: '✦ Brand Strategy',
    headingLines: ['Creative Concept', '& Brand Strategy'],
    items: [
      { icon: '🚀', text: 'Brand Launch / Go-to-Market Strategy' },
      { icon: '💬', text: 'Brand Communication & Positioning' },
      { icon: '📝', text: 'Content Strategy & Storytelling' },
      { icon: '📡', text: 'ATL & BTL Campaign Strategy' },
    ],
    ctaLabel: 'Discuss Strategy',
    ctaTo: '/contact',
  },
  {
    id: 'svc-print',
    num: '02',
    theme: 'white',
    reverse: true,
    image: '/assets/images/services/S_02.png',
    alt: 'Design & Print Solutions — Sneha Enterprises',
    category: '✦ Design & Print',
    headingLines: ['Design &', 'Print Solutions'],
    items: [
      { icon: '🎨', text: 'Graphic & Visual Identity Design' },
      { icon: '📦', text: 'Luxury Product Packaging Design' },
      { icon: '🖨️', text: 'Offset, Digital & 3D Printing' },
      { icon: '🏛️', text: 'Exhibition & Stall Design' },
    ],
    ctaLabel: 'Get Print Solutions',
    ctaTo: '/contact',
  },
  {
    id: 'svc-ai',
    num: '03',
    theme: 'burgundy',
    reverse: false,
    image: '/assets/images/services/S_ai.jpg',
    alt: 'AI Creative & Marketing Solutions — Sneha Enterprises',
    category: '✦ Artificial Intelligence',
    headingLines: ['AI Creative &', 'Marketing Solutions'],
    items: [
      {
        icon: '🤖',
        text: 'AI Content Generation',
        desc: 'Fine-tuned brand-voice ad copy, social captions, blogs & multi-language product copy (GPT-4).',
      },
      {
        icon: '🎨',
        text: 'Generative Visual AI',
        desc: 'On-brand product visuals, campaign imagery & studio assets via DALL-E 3, Midjourney & Stable Diffusion.',
      },
      {
        icon: '📊',
        text: 'Predictive Analytics',
        desc: 'Audience behaviour forecasting, campaign ROI prediction & optimal timing and channel selection.',
      },
      {
        icon: '🎬',
        text: 'AI Video Production',
        desc: 'Script-to-video commercials featuring AI avatars, voiceovers, animations & auto-edited reels (Heygen, Runway ML).',
      },
      {
        icon: '💬',
        text: 'Conversational AI',
        desc: '24/7 website chat & WhatsApp AI assistants engineered to engage visitors and qualify leads automatically.',
      },
      {
        icon: '⚡',
        text: 'Hyper-Personalisation',
        desc: 'Dynamic ad creatives, automated A/B email flows & real-time adaptive landing pages.',
      },
    ],
    ctaLabel: 'Explore AI Solutions',
    ctaTo: '/ai',
  },
  {
    id: 'svc-av',
    num: '04',
    theme: 'white',
    reverse: true,
    image: '/assets/images/services/S_03.png',
    alt: 'Audio & Visual Solutions — Sneha Enterprises',
    category: '✦ Audio Visual',
    headingLines: ['Audio & Visual', 'Solutions'],
    items: [
      { icon: '🎬', text: 'Corporate AV & Brand Films' },
      { icon: '📊', text: 'High-Impact Media Presentations' },
      { icon: '🎞️', text: '2D & 3D Animated Video Production' },
      { icon: '📱', text: 'Social Media Reel & Short Creation' },
    ],
    ctaLabel: 'Start AV Project',
    ctaTo: '/contact',
  },
  {
    id: 'svc-uiux',
    num: '05',
    theme: 'burgundy',
    reverse: false,
    image: '/assets/images/services/S_04.png',
    alt: 'UI & UX Solutions — Sneha Enterprises',
    category: '✦ UI/UX & Web',
    headingLines: ['UI & UX', 'Solutions'],
    items: [
      { icon: '🖥️', text: 'UI/UX Interface & App Design' },
      { icon: '🌐', text: 'Custom Web & E-Commerce Development' },
      { icon: '🔍', text: 'Search Engine Optimization (SEO)' },
      { icon: '⚡', text: 'Performance Digital Solutions' },
    ],
    ctaLabel: 'Build Digital Platform',
    ctaTo: '/contact',
  },
];

const STATS = [
  { target: 25, suffix: '+', label: 'Years of Excellence' },
  { target: 1000, suffix: '+', label: 'Projects Delivered' },
  { target: 1000, suffix: '+', label: 'Satisfied Clients' },
  { target: 5, suffix: '', label: 'Core Service Pillars' },
] as const;

export function ServicesPage() {
  useSeoMeta({
    title: 'Services | Sneha Enterprises — Creative & Digital Solutions',
    description:
      'Explore 360-degree advertising, brand strategy, design & print solutions, audio visual production, and UI/UX web development services by Sneha Enterprises.',
    canonicalUrl: 'https://www.snehaenterprises.in/services',
  });

  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const starfieldRef = useRef<HTMLCanvasElement>(null);
  const statsRef = useRef<HTMLElement>(null);

  const [statCounts, setStatCounts] = useState<string[]>(['0', '0', '0', '0']);

  // Hero Nebula Canvas (paused via IntersectionObserver when scrolled out of view)
  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = heroCanvasRef.current;
    if (!heroEl || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let rafId = 0;
    let visible = true;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = heroEl.offsetHeight || window.innerHeight;
    };
    resize();

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const nodes = Array.from({ length: window.innerWidth < 768 ? 45 : 90 }, () => ({
      x: rand(0, 1) * W,
      y: rand(0, 1) * H,
      r: rand(1.2, 3),
      vx: rand(-0.18, 0.18),
      vy: rand(-0.15, 0.15),
      alpha: rand(0.3, 1),
      baseAlpha: rand(0.3, 1),
      pulseSpeed: rand(0.01, 0.025),
      pulsePhase: rand(0, Math.PI * 2),
      gold: Math.random() > 0.35,
    }));

    const sparks = Array.from({ length: window.innerWidth < 768 ? 20 : 40 }, () => ({
      x: rand(0.1, 0.9) * W,
      y: rand(0, 1) * H,
      r: rand(0.4, 1),
      vx: rand(-0.5, 0.5),
      vy: rand(-0.8, -0.2),
      alpha: rand(0.2, 0.7),
      life: rand(0.3, 1),
    }));

    const resetSpark = (p: (typeof sparks)[number]) => {
      p.x = rand(0.05, 0.95) * W;
      p.y = H + 10;
      p.vy = rand(-1.2, -0.3);
      p.vx = rand(-0.3, 0.3);
      p.life = 1;
      p.alpha = rand(0.3, 0.9);
      p.r = rand(0.4, 1.2);
    };

    const draw = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);

      const grd = ctx.createRadialGradient(W / 2, H * 0.48, 0, W / 2, H * 0.48, Math.min(W, H) * 0.55);
      grd.addColorStop(0, 'rgba(212,175,55,0.08)');
      grd.addColorStop(0.5, 'rgba(180,130,30,0.04)');
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * 0.22;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(212,175,55,${lineAlpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      nodes.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulsePhase += p.pulseSpeed;
        p.alpha = p.baseAlpha * (0.6 + 0.4 * Math.sin(p.pulsePhase));
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;

        const color = p.gold ? '212,175,55' : '245,238,220';
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        glow.addColorStop(0, `rgba(${color},${p.alpha})`);
        glow.addColorStop(0.4, `rgba(${color},${p.alpha * 0.5})`);
        glow.addColorStop(1, `rgba(${color},0)`);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${Math.min(1, p.alpha * 1.4)})`;
        ctx.fill();
      });

      sparks.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.008;
        if (p.life <= 0) {
          resetSpark(p);
          return;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229,193,88,${p.alpha * p.life})`;
        ctx.fill();
      });

      rafId = window.requestAnimationFrame(draw);
    };

    const obs = new IntersectionObserver(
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
    obs.observe(heroEl);
    window.addEventListener('resize', resize);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Background Starfield Canvas
  useEffect(() => {
    const canvas = starfieldRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let rafId = 0;
    let mouseX = 0;
    let mouseY = 0;

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      mouseX = W / 2;
      mouseY = H / 2;
    };
    resize();

    const starCount = window.innerWidth < 768 ? 120 : 260;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.02 + 0.008,
    }));

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const t = Date.now() * 0.001;

      stars.forEach((s) => {
        s.twinkle += s.twinkleSpeed;
        const alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(s.twinkle));
        const dx = (s.x - mouseX) * 0.00005;
        const dy = (s.y - mouseY) * 0.00005;

        ctx.beginPath();
        ctx.arc(s.x + dx, s.y + dy, s.r, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3);
        grad.addColorStop(0, `rgba(229,193,88,${alpha})`);
        grad.addColorStop(0.5, `rgba(212,175,55,${alpha * 0.4})`);
        grad.addColorStop(1, 'rgba(212,175,55,0)');
        ctx.fillStyle = grad;
        ctx.fill();
      });

      for (let i = 0; i < 3; i += 1) {
        const px = W * (0.2 + i * 0.3) + Math.sin(t * 0.3 + i * 1.2) * 80;
        const py = H * (0.3 + Math.sin(t * 0.25 + i * 2.0) * 0.2);
        const rr = 120 + i * 30;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, rr);
        grad.addColorStop(0, 'rgba(212,175,55,0.05)');
        grad.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(px, py, rr, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    document.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  // Scroll Reveals & Animated Eased Stats Counter
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const revealEls = root.querySelectorAll('.reveal');
    const revObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revObs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    revealEls.forEach((el) => revObs.observe(el));

    const statsEl = statsRef.current;
    let rafId = 0;
    let started = false;
    let statsObs: IntersectionObserver | null = null;
    if (statsEl) {
      statsObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !started) {
              started = true;
              const start = performance.now();
              const duration = 1800;
              const tick = (now: number) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(2, -10 * progress);
                setStatCounts(
                  STATS.map((s) => `${Math.floor(eased * s.target)}${progress === 1 ? s.suffix : ''}`)
                );
                if (progress < 1) {
                  rafId = window.requestAnimationFrame(tick);
                }
              };
              rafId = window.requestAnimationFrame(tick);
              statsObs?.disconnect();
            }
          }
        },
        { threshold: 0.45 }
      );
      statsObs.observe(statsEl);
    }

    return () => {
      revObs.disconnect();
      statsObs?.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="page-services" ref={pageRef}>
      <canvas id="starfield" ref={starfieldRef} />
      <FloatingSocial visible />
      <Navbar visible />

      <section className="hero" ref={heroRef}>
        <canvas id="hero-canvas" ref={heroCanvasRef} />
        <div className="hero-ring">
          <div className="hero-ring-circle" />
          <div className="hero-ring-circle" />
          <div className="hero-ring-circle" />
          <div className="hero-ring-circle" />
        </div>
        <div className="hero-gold-aurora" />
        <div className="hero-inner">
          <div className="hero-badge">
            <span className="dot" /> Our Core Services &amp; Capabilities
          </div>
          <h1 className="hero-h1">
            Building Powerful Brands
            <br />
            <span className="italic-gold">That Dominate</span>
          </h1>
          <p className="hero-subtitle">
            Our team specializes in a variety of services that assist, elevate, and empower your business. We
            collaborate with you to develop comprehensive, meaningful, and purpose-driven identities and experiences.
          </p>
          <div className="hero-scroll">
            <span>Scroll to Discover</span>
            <div className="arrow" />
          </div>
        </div>
      </section>

      <section className="intro-section">
        <p className="reveal">
          Let&apos;s speak about how our services can <strong>benefit your organization</strong>. For{' '}
          <strong>25+ years</strong>, we have partnered with industry leaders across pharma, real estate, hospitality,
          jewellery, and beyond — crafting <strong>iconic brand experiences</strong> that stand the test of time.
        </p>
      </section>

      <div className="marquee-section">
        <div className="marquee-track" id="marquee-track">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, i) => (
            <span key={`${topic}-${i}`} className="marquee-item">
              {topic} <span className="marquee-sep">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="services-section">
        <div className="services-label">
          <span className="section-tag reveal">Capabilities &amp; Expertise</span>
          <h2 className="section-h2 reveal">Our Service Pillars</h2>
        </div>

        {SERVICE_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`service-slide slide-${slide.theme}${slide.reverse ? ' reverse' : ''}`}
            id={slide.id}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const px = (e.clientX - rect.left) / rect.width - 0.5;
              const py = (e.clientY - rect.top) / rect.height - 0.5;
              const img = e.currentTarget.querySelector<HTMLImageElement>('.slide-img-panel img');
              if (img) {
                img.style.transform = `scale(1.06) translate3d(${px * 12}px, ${py * 8}px, 0)`;
              }
            }}
            onMouseLeave={(e) => {
              const img = e.currentTarget.querySelector<HTMLImageElement>('.slide-img-panel img');
              if (img) img.style.transform = '';
            }}
          >
            <div className={`slide-img-panel reveal ${slide.reverse ? 'from-right' : 'from-left'}`}>
              <img
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                width={1024}
                height={1024}
              />
            </div>
            <div className={`slide-text-panel reveal ${slide.reverse ? 'from-left' : 'from-right'}`}>
              <span className="slide-num">{slide.num}</span>
              <div className="slide-category">{slide.category}</div>
              <h3 className="slide-h3">
                {slide.headingLines[0]}
                <br />
                {slide.headingLines[1]}
              </h3>
              <ul className="slide-list">
                {slide.items.map((item) => (
                  <li key={item.text} className={item.desc ? 'has-desc' : undefined}>
                    <span className="li-icon">{item.icon}</span>
                    {item.desc ? (
                      <div className="li-content">
                        <span className="li-title">{item.text}</span>
                        <span className="li-desc">{item.desc}</span>
                      </div>
                    ) : (
                      <span>{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
              <Link to={slide.ctaTo} className="slide-cta">
                {slide.ctaLabel} <span className="slide-cta-arrow">→</span>
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section className="stats-section" ref={statsRef}>
        <div className="stats-glow" />
        <div className="stats-grid">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className={`stat-card reveal reveal-d${idx + 1}`}>
              <div className="stat-num">{statCounts[idx]}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="process-section">
        <div className="process-inner">
          <div className="process-header">
            <span className="section-tag reveal">How We Work</span>
            <h2 className="section-h2 reveal">Our Creative Process</h2>
            <p className="reveal">Every great campaign begins with a clear, purpose-driven strategy.</p>
          </div>

          <div className="timeline">
            {[
              {
                num: '1',
                icon: '🎯',
                title: 'Discover',
                desc: 'Deep-dive into your brand, market, and audience to uncover core truths and opportunities.',
              },
              {
                num: '2',
                icon: '💡',
                title: 'Strategize',
                desc: 'We build a bespoke creative strategy and communication roadmap tailored to your goals.',
              },
              {
                num: '3',
                icon: '✏️',
                title: 'Create',
                desc: 'Our award-winning creative team brings ideas to life across print, digital, film, and web.',
              },
              {
                num: '4',
                icon: '🚀',
                title: 'Launch & Grow',
                desc: 'Execute campaigns with precision, measure performance, and continuously optimize for growth.',
              },
            ].map((step, i) => (
              <div key={step.num} className={`timeline-item reveal reveal-d${i + 1}`}>
                <div className="tl-icon">
                  <span className="tl-num">{step.num}</span>
                  {step.icon}
                </div>
                <h3 className="tl-title">{step.title}</h3>
                <p className="tl-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="approach-section">
        <div className="approach-inner">
          <div className="approach-header">
            <span className="section-tag reveal">Our Methodology</span>
            <h2 className="section-h2 reveal">Our Approach</h2>
            <p className="reveal">
              We love to work side by side with{' '}
              <span className="hl">ambitious perfectionist and challenges-loving clients.</span>
            </p>
          </div>
          <div className="approach-list">
            {[
              {
                num: '01.',
                title: 'Partnership',
                desc: 'We believe in design partnership and co-creation. We like to discuss, plan and be a part of your team. Only sharing the same vision can achieve great results.',
              },
              {
                num: '02.',
                title: 'Closeness',
                desc: 'We work closely and listen to our clients. We carefully research them to understand their story, their history, and their aspirations.',
              },
              {
                num: '03.',
                title: 'Future',
                desc: 'We believe in strong and continuous relationships. We aim to become a trusted partner of our clients, not just a service provider.',
              },
              {
                num: '04.',
                title: 'Commitment',
                desc: 'We commit to clients with international standards, time efficiency, production excellence, and flexible brand framework development that connects with users in all environments.',
              },
            ].map((item, i) => (
              <div key={item.num} className={`approach-item reveal reveal-d${i + 1}`}>
                <div className="approach-num">{item.num}</div>
                <div className="approach-content">
                  <h3 className="approach-title">{item.title}</h3>
                  <p className="approach-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-orb" />
        <h2 className="cta-h2 reveal">
          Ready To Elevate
          <br />
          <span className="italic-gold">Your Brand?</span>
        </h2>
        <p className="cta-sub reveal">
          Let&apos;s craft extraordinary creative experiences together. From concept to completion — we are your
          strategic creative partner.
        </p>
        <div className="cta-btns reveal">
          <Link to="/contact" className="btn-gold">
            Start A Project →
          </Link>
          <Link to="/portfolio" className="btn-outline">
            View Our Work
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
export default ServicesPage;
