import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Navbar } from '@/components/Navbar';
import { FloatingSocial } from '@/components/FloatingSocial';
import { Footer } from '@/components/Footer';
import { ParticleField } from '@/components/ParticleField';
import { SITE_INFO } from '@/data/site';
import { useSeoMeta } from '@/hooks/useSeoMeta';
import { useViewportVideo } from '@/hooks/useViewportVideo';
import '@/styles/contact.css';

const SERVICE_CHIPS = [
  'Branding & Identity',
  'Videos',
  'Social Presence',
  'Design Solutions',
  'Web Experiences',
  'Digital Marketing',
] as const;

export function ContactPage() {
  useSeoMeta({
    title: 'Contact Us | Sneha Enterprises',
    description:
      'Get in touch with Sneha Enterprises — a creative advertising firm in Borivali, Mumbai. Call, email or visit us.',
    canonicalUrl: 'https://www.snehaenterprises.in/contact',
  });

  const heroRef = useRef<HTMLElement>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 769px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)');
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useViewportVideo(heroVideoRef, { threshold: 0.15, enabled: isDesktop });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('Unable to submit form. Please use direct contact options below:');

  // Popping Hero Stars Canvas (paused when scrolled out of hero)
  useEffect(() => {
    const heroEl = heroRef.current;
    const canvas = heroCanvasRef.current;
    if (!heroEl || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let time = 0;
    let rafId = 0;
    let visible = true;

    interface HeroStar {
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

    let stars: HeroStar[] = [];

    const initStars = (n: number) => {
      stars = Array.from({ length: n }, () => ({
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
      H = canvas.height = heroEl.offsetHeight || window.innerHeight * 0.52;
      initStars(window.innerWidth < 768 ? 90 : 0);
    };
    resize();

    const drawDiamondStar = (x: number, y: number, size: number, alpha: number, color: string) => {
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

      for (let i = 0; i < stars.length; i += 1) {
        const p = stars[i];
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
          drawDiamondStar(p.x, p.y, renderR * 4, flareAlpha, p.color);
        }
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
    window.addEventListener('resize', resize);

    return () => {
      visible = false;
      window.cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  const toggleChip = (val: string) => {
    setSelectedChips((prev) => (prev.includes(val) ? prev.filter((item) => item !== val) : [...prev, val]));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitState('idle');

    const nextErrors: Record<string, boolean> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) nextErrors.name = true;
    if (!email.trim() || !emailRegex.test(email.trim())) nextErrors.email = true;
    if (phone.trim() && phone.trim().length < 7) nextErrors.phone = true;
    if (!message.trim()) nextErrors.msg = true;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstId = nextErrors.name ? 'f-name' : nextErrors.email ? 'f-email' : nextErrors.phone ? 'f-phone' : 'f-msg';
      const el = document.getElementById(firstId);
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const formData = new FormData(formRef.current ?? e.currentTarget);
      if (selectedChips.length > 0) {
        formData.append('Services Requested', selectedChips.join(', '));
      }
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (data.success) {
        setSubmitState('success');
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
        setSelectedChips([]);
      } else {
        throw new Error(data.message ?? 'Submission failed');
      }
    } catch {
      setErrorText('Unable to send message automatically right now. Please use a direct contact option below:');
      setSubmitState('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-contact" ref={pageRef}>
      <ParticleField count={140} />
      <FloatingSocial visible />
      <Navbar visible />

      <section className={`hero${isDesktop ? ' hero-desktop-video' : ''}`} ref={heroRef}>
        {isDesktop ? (
          <div className="hero-video-bg" aria-hidden="true">
            <video
              ref={heroVideoRef}
              src="/assets/videos/contact_hero_desktop.mp4"
              poster="/assets/images/contact_hero_desktop_poster.jpg"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Sneha Enterprises logo formation animation"
            />
            <div className="hero-video-scrim" />
          </div>
        ) : (
          <>
            <canvas id="contact-hero-canvas" ref={heroCanvasRef} />
            <div className="hero-ring ring-1" />
            <div className="hero-ring ring-2" />
            <div className="hero-ring ring-3" />
            <div className="hero-orb" />
            <div className="hero-orb-2" />

            {['sp1', 'sp2', 'sp3', 'sp4', 'sp5', 'sp6', 'sp7', 'sp8', 'sp9', 'sp10'].map((sp) => (
              <div key={sp} className={`sparkle ${sp}`} />
            ))}
          </>
        )}

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            Let&apos;s Connect
            <span className="eyebrow-line" />
          </div>

          <h1 className="hero-title">
            Got Plans for
            <br />
            <span className="gold-text">Your Brand?</span>
          </h1>

          <svg className="brand-underline" viewBox="0 0 540 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 10 Q 60 4, 120 10 Q 180 16, 240 10 Q 300 4, 360 10 Q 420 16, 480 10 Q 520 7, 536 10" />
          </svg>
        </div>
      </section>

      <section className="contact-main-band">
        <div className="contact-cards-grid">
          <div className="contact-card contact-office-card">
            <h2 className="contact-card-heading">Office Details</h2>

            <div className="office-detail-row">
              <div className="office-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="office-detail-copy">
                <span className="office-label">Address</span>
                <p>
                  <strong>Sneha Enterprises</strong>
                  <br />
                  203, Aparna Building, T.P.S. III,
                  <br />
                  Near Veer Savarkar Garden,
                  <br />
                  Borivali (W), Mumbai – 400092
                </p>
              </div>
            </div>

            <div className="office-detail-row">
              <div className="office-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div className="office-detail-copy">
                <span className="office-label">Mobile / Telephone</span>
                <p>
                  <a href="tel:+919820142199">+91 98201 42199</a>
                  {' / '}
                  <a href="tel:+919820042199">+91 98200 42199</a>
                  <br />
                  <a href="tel:+919930304621">+91 99303 04621</a>
                  {' / '}
                  <a href="tel:+919930304622">+91 99303 04622</a>
                </p>
              </div>
            </div>

            <div className="office-detail-row last">
              <div className="office-icon-box" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="office-detail-copy">
                <span className="office-label">Email</span>
                <p>
                  <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
                  <br />
                  <a href={`mailto:${SITE_INFO.chairmanEmail}`}>{SITE_INFO.chairmanEmail}</a>
                </p>
              </div>
            </div>
          </div>

          <div className="contact-card contact-form-card">
            <h2 className="contact-card-heading">Send a Message</h2>
            <p className="contact-card-sub">Fill out the form below for a prompt reply.</p>

            <form ref={formRef} id="contact-form" onSubmit={handleSubmit} noValidate>
              <input type="hidden" name="access_key" value="5517d750-b26e-4119-9026-91920f591a53" />
              <input type="hidden" name="subject" value="New Inquiry from Sneha Enterprises Website" />
              <input type="hidden" name="from_name" value="Sneha Enterprises Website" />
              <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

              <div className="clean-form-grid">
                <div className={`clean-field full${errors.name ? ' error' : ''}`}>
                  <label htmlFor="f-name">
                    Your Name <span>*</span>
                  </label>
                  <input
                    type="text"
                    id="f-name"
                    name="name"
                    placeholder="Enter your full name"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((p) => ({ ...p, name: false }));
                    }}
                  />
                  <span className="field-error-msg">Please enter your full name.</span>
                </div>

                <div className={`clean-field${errors.email ? ' error' : ''}`}>
                  <label htmlFor="f-email">
                    Email <span>*</span>
                  </label>
                  <input
                    type="email"
                    id="f-email"
                    name="email"
                    placeholder="you@company.com"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((p) => ({ ...p, email: false }));
                    }}
                  />
                  <span className="field-error-msg">Please enter a valid email address.</span>
                </div>

                <div className={`clean-field${errors.phone ? ' error' : ''}`}>
                  <label htmlFor="f-phone">Phone Number</label>
                  <input
                    type="tel"
                    id="f-phone"
                    name="phone"
                    placeholder="+91 98XXX XXXXX"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrors((p) => ({ ...p, phone: false }));
                    }}
                  />
                  <span className="field-error-msg">Please enter a valid phone number.</span>
                </div>

                <div className="clean-field full">
                  <label htmlFor="f-company">Company</label>
                  <input
                    type="text"
                    id="f-company"
                    name="company"
                    placeholder="Company / Brand name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                <div className="clean-field full">
                  <span className="clean-field-label">Services</span>
                  <div className="chip-grid">
                    {SERVICE_CHIPS.map((chip, idx) => (
                      <div key={chip} className="chip">
                        <input
                          type="checkbox"
                          id={`chip-${idx}`}
                          checked={selectedChips.includes(chip)}
                          onChange={() => toggleChip(chip)}
                        />
                        <label htmlFor={`chip-${idx}`}>{chip}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`clean-field full${errors.msg ? ' error' : ''}`}>
                  <label htmlFor="f-msg">
                    Message <span>*</span>
                  </label>
                  <textarea
                    id="f-msg"
                    name="message"
                    placeholder="Brief note about your project..."
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setErrors((p) => ({ ...p, msg: false }));
                    }}
                  />
                  <span className="field-error-msg">Please enter a short message.</span>
                </div>
              </div>

              <button type="submit" className="clean-submit-btn" id="submit-btn" disabled={submitting}>
                {submitting ? 'SENDING…' : 'SEND MESSAGE'}
              </button>

              <div className={`form-success-msg${submitState === 'success' ? ' show' : ''}`} id="form-success">
                <svg viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <div>
                  <strong>Message sent!</strong> We&apos;ll reply within 24 hours.
                </div>
              </div>

              <div className={`form-error-msg${submitState === 'error' ? ' show' : ''}`} id="form-error">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <svg viewBox="0 0 24 24" style={{ width: '20px', height: '20px', fill: 'none', stroke: '#b91c1c', strokeWidth: 2.5 }}>
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{errorText}</span>
                </div>
                <div className="fallback-btn-group">
                  <a href="mailto:info@snehaenterprises.in?subject=Website%20Inquiry" className="fallback-btn">
                    Email Us
                  </a>
                  <a
                    href="https://wa.me/919930304621?text=Hi%20Sneha%20Enterprises%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fallback-btn"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-location-band">
        <div className="location-inner">
          <div className="location-header">
            <div>
              <h2 className="location-title">Our Location</h2>
              <p className="location-address">
                203, Aparna Building, T.P.S. III, Near Veer Savarkar Garden, Borivali (West), Mumbai — 400092
              </p>
            </div>
            <a
              className="location-maps-btn"
              href="https://www.google.com/maps/search/Aparna+TPS+III+Borivali+West+Mumbai+400092"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps &#8599;
            </a>
          </div>

          <div className="location-map-frame">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.2!2d72.84583!3d19.22881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b1735c3e8a9b%3A0xc8a4a5f7e2b3d14!2sAparna%2C%20TPS%20III%2C%20Borivali%20West%2C%20Mumbai%2C%20Maharashtra%20400092!5e0!3m2!1sen!2sin!4v1754170000000!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sneha Enterprises – Aparna Building, Borivali West, Mumbai"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
export default ContactPage;
