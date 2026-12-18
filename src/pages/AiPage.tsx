import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { FloatingSocial } from '@/components/FloatingSocial';
import { Footer } from '@/components/Footer';
import { useSeoMeta } from '@/hooks/useSeoMeta';
import '@/styles/ai.css';

const AI_STATS = [
  { target: 10, suffix: 'x', label: 'Faster Content', caption: 'Automated copy, visuals & campaign variants' },
  { target: 85, suffix: '%', label: 'Cost Reduction', caption: 'Streamlined AI production vs traditional shoots' },
  { target: 300, suffix: '+', label: 'AI Campaigns', caption: 'Deployed across digital, social & performance' },
  { target: 4, suffix: 'x', label: 'Higher Engagement', caption: 'Real-time personalisation & predictive ROI' },
] as const;

const HERO_AI_PROMPTS = [
  { tag: 'GEN-VISUAL', text: 'Synthesizing 4K luxury architectural key visuals & photoreal renders...' },
  { tag: 'BRAND-GPT', text: 'Training fine-tuned brand-voice copy models across campaigns...' },
  { tag: 'AI VIDEO', text: 'Rendering AI presenter films & auto-edited social reels in hours...' },
  { tag: 'ROI ENGINE', text: 'Predicting audience conversion lift & dynamic creative winners...' },
] as const;

const AI_CARDS = [
  {
    variant: 'cyan',
    icon: '🤖',
    title: 'AI Content Generation',
    desc: 'Generate high-converting ad copy, social captions, blogs, and product descriptions at scale using fine-tuned language models trained on your brand voice.',
    tags: ['GPT-4', 'Brand Voice', 'Multi-Language'],
  },
  {
    variant: 'violet',
    icon: '🎨',
    title: 'Generative Visual AI',
    desc: 'Create stunning product visuals, campaign imagery, and marketing assets using diffusion models — on-brand, on-demand, at a fraction of traditional costs.',
    tags: ['DALL-E 3', 'Midjourney', 'Stable Diffusion'],
  },
  {
    variant: 'gold',
    icon: '📊',
    title: 'Predictive Analytics',
    desc: 'AI models that analyse audience behaviour, predict campaign ROI, and suggest optimal timing, channels, and creatives before you spend a single rupee.',
    tags: ['Forecasting', 'Audience AI', 'ROI Prediction'],
  },
  {
    variant: 'pink',
    icon: '🎬',
    title: 'AI Video Production',
    desc: 'Transform scripts into full marketing videos with AI avatars, voiceovers, animations, and auto-edited reels — in hours, not weeks.',
    tags: ['Heygen', 'Runway ML', 'Auto-Reels'],
  },
  {
    variant: 'cyan',
    icon: '💬',
    title: 'Conversational AI',
    desc: 'Intelligent chatbots and AI assistants that engage website visitors, qualify leads, and convert enquiries into customers — 24/7 without human intervention.',
    tags: ['Lead Gen Bot', 'WhatsApp AI', 'Website Chat'],
  },
  {
    variant: 'violet',
    icon: '⚡',
    title: 'Hyper-Personalisation',
    desc: 'AI-driven dynamic content that adapts to every user — personalised email sequences, landing pages, and ad creatives based on real-time behavioural data.',
    tags: ['Dynamic Ads', 'Email AI', 'A/B Automation'],
  },
] as const;

export function AiPage() {
  useSeoMeta({
    title: 'AI Solutions — Sneha Enterprises',
    description:
      'Sneha Enterprises AI Solutions — Intelligent, generative AI-powered marketing, content creation, branding and digital experiences for forward-thinking brands.',
    canonicalUrl: 'https://www.snehaenterprises.in/ai',
  });

  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroNeuralRef = useRef<HTMLCanvasElement>(null);
  const orbitCanvasRef = useRef<HTMLCanvasElement>(null);
  const ctaSectionRef = useRef<HTMLElement>(null);
  const ctaCanvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const statsBarRef = useRef<HTMLElement>(null);

  const [statCounts, setStatCounts] = useState<string[]>(['10x', '85%', '300+', '4x']);
  const [promptIdx, setPromptIdx] = useState(0);

  const dustParticles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const colors = [
          'rgba(212,175,55,0.6)',
          'rgba(229,193,88,0.6)',
          'rgba(243,229,171,0.5)',
          'rgba(180,120,40,0.4)',
        ];
        const sz = (i % 4) + 2;
        return {
          id: i,
          left: `${((i * 37) % 97) + 1}%`,
          size: `${sz}px`,
          bg: colors[i % colors.length],
          duration: `${8 + ((i * 3) % 12)}s`,
          delay: `-${(i * 1.7) % 12}s`,
          blur: `${(i % 3) * 0.5}px`,
        };
      }),
    []
  );

  // GPU-composited Custom Cursor (zero left/top reflow)
  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };

    const animRing = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(animRing);
    };
    rafId = window.requestAnimationFrame(animRing);
    document.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
    };
  }, []);

  // Rotate live AI capability telemetry chip smoothly
  useEffect(() => {
    const id = window.setInterval(() => {
      setPromptIdx((prev) => (prev + 1) % HERO_AI_PROMPTS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  // Lightweight Interactive Neural Synapse Overlay (pauses offscreen)
  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = heroNeuralRef.current;
    if (!heroEl || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let rafId = 0;
    let visible = true;

    const resize = () => {
      W = canvas.width = heroEl.offsetWidth || window.innerWidth;
      H = canvas.height = heroEl.offsetHeight || 560;
    };
    resize();

    const count = window.innerWidth < 768 ? 18 : 34;
    const maxDist = window.innerWidth < 768 ? 120 : 165;
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: (idx < count * 0.3 ? 0.1 + Math.random() * 0.45 : 0.42 + Math.random() * 0.56) * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 1.8 + 1.1,
      phase: Math.random() * Math.PI * 2,
    }));

    let mx = W * 0.68;
    let my = H * 0.48;
    const onMove = (e: MouseEvent) => {
      const rect = heroEl.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };

    const draw = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.phase += 0.03;
        const dx = mx - n.x;
        const dy = my - n.y;
        const distMouse = Math.hypot(dx, dy);
        if (distMouse > 8 && distMouse < 190) {
          n.vx += (dx / distMouse) * 0.008;
          n.vy += (dy / distMouse) * 0.008;
        }
        const sp = Math.hypot(n.vx, n.vy);
        if (sp > 0.85) {
          n.vx *= 0.85 / sp;
          n.vy *= 0.85 / sp;
        }
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.34;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(229, 193, 88, ${alpha})`;
            ctx.lineWidth = (1 - d / maxDist) * 1.1;
            ctx.stroke();
          }
        }

        const pulse = 0.65 + 0.35 * Math.sin(n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 241, 184, ${0.72 * pulse})`;
        ctx.fill();
      }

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
    heroEl.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      heroEl.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Orbit Canvas (paused when offscreen)
  useEffect(() => {
    const canvas = orbitCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let rafId = 0;
    let visible = false;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth || 400;
      H = canvas.height = canvas.offsetHeight || 400;
    };
    resize();

    const orbits = [
      { r: 80, speed: 0.008, items: [{ label: 'AI', color: '#e5c158', angle: 0 }] },
      { r: 145, speed: -0.005, items: [{ label: 'GPT', color: '#d4af37', angle: 0 }, { label: 'ML', color: '#d4af37', angle: Math.PI }] },
      {
        r: 210,
        speed: 0.004,
        items: [
          { label: 'Data', color: '#f3e5ab', angle: 0 },
          { label: 'Auto', color: '#f3e5ab', angle: Math.PI * 0.67 },
          { label: 'ROI', color: '#f3e5ab', angle: Math.PI * 1.33 },
        ],
      },
    ];

    const frame = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const orbsRadius = 60;
      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, orbsRadius);
      grd.addColorStop(0, 'rgba(229, 193, 88, 0.28)');
      grd.addColorStop(1, 'rgba(212, 175, 55, 0)');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(cx, cy, orbsRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '28px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🧠', cx, cy);

      orbits.forEach((orb) => {
        ctx.beginPath();
        ctx.arc(cx, cy, orb.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(229, 193, 88, 0.34)';
        ctx.lineWidth = 1.25;
        ctx.stroke();

        orb.items.forEach((item) => {
          item.angle += orb.speed;
          const x = cx + Math.cos(item.angle) * orb.r;
          const y = cy + Math.sin(item.angle) * orb.r;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 22);
          g.addColorStop(0, 'rgba(229, 193, 88, 0.45)');
          g.addColorStop(1, 'rgba(212, 175, 55, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 22, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#e5c158';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.font = 'bold 12px Outfit';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#ffffff';
          ctx.fillText(item.label, x, y - 22);
        });
      });

      rafId = window.requestAnimationFrame(frame);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) {
            resize();
            window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(frame);
          }
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(canvas);
    window.addEventListener('resize', resize);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  // CTA Wave Canvas (paused when offscreen)
  useEffect(() => {
    const sec = ctaSectionRef.current;
    const canvas = ctaCanvasRef.current;
    if (!sec || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let t = 0;
    let rafId = 0;
    let visible = false;

    const resize = () => {
      W = canvas.width = canvas.offsetWidth || window.innerWidth;
      H = canvas.height = canvas.offsetHeight || 400;
    };
    resize();

    const frame = () => {
      if (!visible) return;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#3f0002';
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.moveTo(0, H / 2);
        for (let x = 0; x <= W; x += 6) {
          const y =
            H / 2 +
            Math.sin(((x / W) * 4 + t * 0.015 + i) * Math.PI) * 60 +
            Math.sin(((x / W) * 7 - t * 0.02 + i) * Math.PI) * 30;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        const hue = [45, 38, 50, 32][i];
        const grd = ctx.createLinearGradient(0, 0, W, 0);
        grd.addColorStop(0, `hsla(${hue},85%,55%,0.08)`);
        grd.addColorStop(0.5, `hsla(${hue},85%,55%,0.15)`);
        grd.addColorStop(1, `hsla(${hue},85%,55%,0.06)`);
        ctx.fillStyle = grd;
        ctx.fill();
      }
      t += 1;
      rafId = window.requestAnimationFrame(frame);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible) {
            resize();
            window.cancelAnimationFrame(rafId);
            rafId = window.requestAnimationFrame(frame);
          }
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(sec);
    window.addEventListener('resize', resize);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Scroll Reveal + Stats Counters
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    root.querySelectorAll<HTMLElement>('.ai-card').forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.08}s`;
    });
    root.querySelectorAll<HTMLElement>('.process-step').forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.12}s`;
    });
    root.querySelectorAll<HTMLElement>('.why-point').forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`;
    });
    root.querySelectorAll<HTMLElement>('.stat-item').forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.08}s`;
    });

    const revealEls = root.querySelectorAll('.ai-card, .process-step, .why-point, .stat-item');
    const revObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revObs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '60px 0px' }
    );
    revealEls.forEach((el) => revObs.observe(el));

    const statsEl = statsBarRef.current;
    const timers: number[] = [];
    let started = false;
    let statsObs: IntersectionObserver | null = null;
    if (statsEl) {
      statsObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !started) {
              started = true;
              AI_STATS.forEach((stat, idx) => {
                const step = stat.target / 50;
                let cur = 0;
                const timer = window.setInterval(() => {
                  cur = Math.min(cur + step, stat.target);
                  setStatCounts((prev) => {
                    const next = [...prev];
                    next[idx] = `${Math.floor(cur)}${stat.suffix}`;
                    return next;
                  });
                  if (cur >= stat.target) {
                    window.clearInterval(timer);
                  }
                }, 30);
                timers.push(timer);
              });
              statsObs?.disconnect();
            }
          }
        },
        { threshold: 0.15 }
      );
      statsObs.observe(statsEl);
    }

    return () => {
      revObs.disconnect();
      statsObs?.disconnect();
      timers.forEach((t) => window.clearInterval(t));
    };
  }, []);

  return (
    <div className="page-ai" ref={pageRef}>
      <FloatingSocial visible />
      <Navbar visible />

      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />

      <div className="particle-wrap" id="particles-bg">
        {dustParticles.map((p) => (
          <div
            key={p.id}
            className="ptcl"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              background: p.bg,
              animationDuration: p.duration,
              animationDelay: p.delay,
              filter: `blur(${p.blur})`,
            }}
          />
        ))}
      </div>

      <section className="ai-hero" ref={heroRef}>
        <picture className="hero-bg-picture">
          <source media="(max-width: 768px)" srcSet="/assets/images/ai/ai_hero_mobile.jpg" />
          <img
            src="/assets/images/ai/ai_hero_bg.jpg"
            alt="Sneha Enterprises Generative AI Couture and Neural Architecture"
            className="hero-bg-photo"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        </picture>
        <div className="hero-scrim" />
        <canvas className="hero-neural-canvas" ref={heroNeuralRef} aria-hidden="true" />
        <div className="hero-ai-grid" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-top-meta">
            <div className="hero-breadcrumb">
              <Link to="/">HOME</Link>
              <span className="crumb-sep">/</span>
              <span className="crumb-active">AI STUDIO</span>
            </div>
            <div className="hero-engine-badge">
              <span className="pulse-dot" />
              <span>NEURAL ENGINE ACTIVE</span>
            </div>
          </div>

          <h1 className="hero-h1">
            <span className="title-white">MARKETING RE-IMAGINED</span>
            <br />
            <span className="gold-gradient">WITH GENERATIVE AI.</span>
          </h1>

          <p className="hero-sub">
            We fuse neural synthesis, predictive intelligence, and automated creative pipelines to launch campaigns,
            photoreal visuals, and content that scale 10x faster across India.
          </p>

          <button
            type="button"
            className="hero-ai-console"
            onClick={() => setPromptIdx((prev) => (prev + 1) % HERO_AI_PROMPTS.length)}
            title="Click to cycle live AI capabilities"
          >
            <span className="ai-eq" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="ai-console-tag">{HERO_AI_PROMPTS[promptIdx].tag}</span>
            <span className="ai-console-text">{HERO_AI_PROMPTS[promptIdx].text}</span>
          </button>

          <div className="hero-filter-row">
            <Link to="/contact" className="hero-pill active">
              START AI PROJECT &#8594;
            </Link>
            <a href="#ai-services" className="hero-pill">
              CREATIVE SERVICES
            </a>
            <a href="#ai-process" className="hero-pill">
              AI WORKFLOW
            </a>
            <a href="#ai-why" className="hero-pill">
              THE ADVANTAGE
            </a>
          </div>
        </div>
      </section>

      <section className="hero-stats-band" ref={statsBarRef} aria-label="AI Studio Metrics">
        <div className="hero-stats">
          {AI_STATS.map((stat, idx) => (
            <div key={stat.label} className="stat-item visible">
              <div className="stat-num">{statCounts[idx]}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-caption">{stat.caption}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="ai-services" className="ai-services-band">
        <div className="ai-services">
          <div className="ai-services-header">
            <div className="section-tag cyan">
              <span className="tag-line" />
              What We Offer
            </div>
            <h2 className="section-h2">
              AI-Powered
              <br />
              Creative Services
            </h2>
            <p className="section-p">
              From intelligent content generation to hyper-personalised campaigns — our AI suite covers every dimension
              of modern marketing.
            </p>
          </div>
          <div className="ai-services-grid">
            {AI_CARDS.map((card) => (
              <div
                key={card.title}
                className={`ai-card ${card.variant}-card`}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  e.currentTarget.style.transform = `translate3d(0, -8px, 0) scale(1.01) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = '';
                }}
              >
                <div className={`card-orb ${card.variant}`} />
                <div className={`card-icon ${card.variant}`}>{card.icon}</div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-desc">{card.desc}</p>
                <div className="card-tags">
                  {card.tags.map((tag) => (
                    <span key={tag} className={`card-tag ${card.variant}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-process" className="ai-process">
        <div className="ai-process-inner">
          <div className="section-tag violet">
            <span className="tag-line" />
            Our Workflow
          </div>
          <h2 className="section-h2">
            How We Build
            <br />
            Your AI Campaign
          </h2>
          <p className="section-p">
            A structured, human-AI collaborative workflow that delivers measurable outcomes every time.
          </p>
          <div className="process-timeline">
            {[
              {
                num: '01',
                cls: 'c1',
                title: 'Brand Intelligence Intake',
                desc: 'We onboard your brand guidelines, past campaigns, and audience data. Our AI learns your voice, visual identity, and competitive landscape within hours, not weeks.',
              },
              {
                num: '02',
                cls: 'c2',
                title: 'AI Strategy Generation',
                desc: 'Generative models produce dozens of campaign concepts, content strategies, and channel plans. Our creative team curates and refines the most powerful ones for your goals.',
              },
              {
                num: '03',
                cls: 'c3',
                title: 'Rapid Creative Production',
                desc: 'AI generates copy, visuals, videos, and complete campaign assets simultaneously. What used to take 3 weeks now takes 48 hours — with higher creative variety.',
              },
              {
                num: '04',
                cls: 'c4',
                title: 'Launch, Learn and Optimise',
                desc: 'We deploy across platforms and let AI continuously analyse performance, automatically iterate creatives, and reallocate budget — your campaign evolves in real time.',
              },
            ].map((step) => (
              <div key={step.num} className="process-step">
                <div className={`step-num ${step.cls}`}>{step.num}</div>
                <div className="step-body">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-why" className="ai-why-band">
        <div className="why-ai-wrap">
          <div className="section-tag gold">
            <span className="tag-line" />
            The Advantage
          </div>
          <h2 className="section-h2">
            Why AI-Powered
            <br />
            Marketing Wins
          </h2>
          <div className="why-ai-grid">
            <div className="why-ai-visual">
              <canvas id="orbit-canvas" ref={orbitCanvasRef} />
            </div>
            <div className="why-ai-points">
              <div className="why-point">
                <div className="why-point-icon">
                  ⚡
                </div>
                <div className="why-point-body">
                  <h4>Speed at Scale</h4>
                  <p>
                    Generate 100 ad variants in the time it takes to create one manually. AI enables your brand to move
                    at the speed of culture.
                  </p>
                </div>
              </div>
              <div className="why-point">
                <div className="why-point-icon">
                  🎯
                </div>
                <div className="why-point-body">
                  <h4>Precision Targeting</h4>
                  <p>
                    AI analyses millions of data points to find the exact audience segments most likely to convert —
                    eliminating wasted spend.
                  </p>
                </div>
              </div>
              <div className="why-point">
                <div className="why-point-icon">
                  💡
                </div>
                <div className="why-point-body">
                  <h4>Always-On Optimisation</h4>
                  <p>
                    Unlike human campaigns that stagnate, AI-driven campaigns continuously evolve — improving performance
                    with every impression.
                  </p>
                </div>
              </div>
              <div className="why-point">
                <div className="why-point-icon">
                  🔮
                </div>
                <div className="why-point-body">
                  <h4>Predictive Intelligence</h4>
                  <p>
                    Our models predict trends before they peak, allowing your brand to ride cultural moments ahead of
                    competitors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ai-cta" ref={ctaSectionRef}>
        <canvas id="cta-canvas" ref={ctaCanvasRef} />
        <div className="cta-content">
          <div className="section-tag cyan" style={{ justifyContent: 'center', marginBottom: '24px' }}>
            <span className="tag-line" />
            Let&apos;s Build Together
          </div>
          <h2 className="cta-h2">
            Ready to Supercharge
            <br />
            Your Brand with <span className="cta-highlight">AI</span>?
          </h2>
          <p className="cta-sub">
            Partner with Sneha Enterprises and transform how you create, distribute, and optimise your marketing —
            intelligently.
          </p>
          <div className="hero-cta-group">
            <Link to="/contact" className="btn-primary">
              <span>Get a Free AI Audit</span>
              <span>&#8594;</span>
            </Link>
            <Link to="/about" className="btn-outline">
              About Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
export default AiPage;
