"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const quotes = [
  {
    text: "I had amazing coloring experience at Curls 360 family salon. I want to thank my stylist Rizwan for the amazing service. He took time to understand my hair type and maintenance. No rush. Everything explained on details. So i just felt too comfortable and confidence on makeover. Got the exact shade to my hair that he suggested , it blend with my skin tone. Amazing service and clean ambience. Will definitely come back for other services and recommend for everyone those want to.have professional touch for your hair",
    author: "— Sneha Benoy",
  },
  {
    text: "I did a curly haircut and curl styling here, and I’m very happy with the result. The stylist took time to understand my curl pattern and gave a proper layered cut without damaging volume. The service was professional, and the results looked natural and frizz-free. Definitely recommend for curly hair.",
    author: "— Anjali Nath R",
  },
  {
    text: "I came to get cherry coke red hair and was very happy with the results!! The stylist was very attentive and detailed. She understood exactly what I was after and what would look good for me and gave me a great look at the end. Would highly recommend this place. Very happy with the service :)",
    author: "— Sandra Joseph",
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quoteFade, setQuoteFade] = useState(true);
  const [formStatus, setFormStatus] = useState(
    "We'll confirm by phone or email within 3 hours."
  );
  const [formStatusColor, setFormStatusColor] = useState("var(--smoke)");
  
  // Interactive Lightbox State
  const [activeMedia, setActiveMedia] = useState<{
    src: string;
    isVideo: boolean;
    title: string;
    type: string;
  } | null>(null);

  // Counter roll-up states
  const [stat1, setStat1] = useState(0);
  const [stat2, setStat2] = useState(0);
  const [stat3, setStat3] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);

  const threadPathRef = useRef<SVGPathElement>(null);
  const mapGridRef = useRef<SVGGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 3D Card Tilt Handlers
  const handleCardTilt = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleCardReset = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  // Golden glow cursor trail canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      maxLife: number;
      life: number;
      color: string;
    }

    const particles: Particle[] = [];
    let mouse = { x: -100, y: -100, active: false };

    const goldColors = [
      "rgba(255, 215, 0,",   // Gold
      "rgba(247, 208, 112,", // Warm Gold
      "rgba(212, 175, 55,",  // Metallic Gold
      "rgba(255, 239, 148,"  // Light Gold
    ];

    const addParticles = (x: number, y: number, count = 2) => {
      for (let i = 0; i < count; i++) {
        const colorBase = goldColors[Math.floor(Math.random() * goldColors.length)];
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.5 + 0.3;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          size: Math.random() * 3.5 + 1.5,
          alpha: 1,
          maxLife: Math.random() * 25 + 20,
          life: 0,
          color: colorBase,
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      addParticles(mouse.x, mouse.y, 3);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
        addParticles(mouse.x, mouse.y, 3);
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw cursor glow spotlight
      if (mouse.active && mouse.x > 0 && mouse.y > 0) {
        const radGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          75
        );
        radGlow.addColorStop(0, "rgba(255, 215, 0, 0.28)");
        radGlow.addColorStop(0.4, "rgba(212, 175, 55, 0.12)");
        radGlow.addColorStop(1, "rgba(255, 215, 0, 0)");

        ctx.fillStyle = radGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 75, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw and update particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha = Math.max(0, 1 - p.life / p.maxLife);

        if (p.life >= p.maxLife || p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(212, 175, 55, 0.8)";
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.alpha, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  // Handle nav background & scroll progress thread
  useEffect(() => {
    const threadPath = threadPathRef.current;
    if (!threadPath) return;

    let rafId: number;

    const updateThread = () => {
      const threadLen = Math.ceil(threadPath.getTotalLength()) + 5;
      threadPath.style.strokeDasharray = `${threadLen}`;

      const y = window.scrollY || window.pageYOffset || 0;
      setIsScrolled(y > 40);

      const totalH = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      const winH = window.innerHeight;
      const docH = totalH - winH;

      let pct = 0;
      if (docH > 0) {
        pct = y / docH;
        if (y + winH >= totalH - 15) {
          pct = 1;
        }
      }
      pct = Math.max(0, Math.min(pct, 1));
      threadPath.style.strokeDashoffset = `${threadLen * (1 - pct)}`;
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateThread);
    };

    updateThread();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("load", updateThread);

    // Recalculate after images load
    const timeoutId = setTimeout(updateThread, 1000);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("load", updateThread);
    };
  }, []);

  // Intersection observer for reveal elements
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Counter Roll-up Animation effect
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    let hasAnimated = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          hasAnimated = true;
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);

            setStat1(Math.floor(ease * 4000));
            setStat2(Math.floor(ease * 5));
            setStat3(parseFloat((ease * 4.6).toFixed(1)));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setStat1(4000);
              setStat2(5);
              setStat3(4.6);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto rotation for testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      showQuote((quoteIndex + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [quoteIndex]);

  // SVG grid lines for map
  useEffect(() => {
    if (!mapGridRef.current) return;
    let lines = "";
    for (let x = 0; x <= 800; x += 40) {
      lines += `<line x1="${x}" y1="0" x2="${x}" y2="500"/>`;
    }
    for (let y = 0; y <= 500; y += 40) {
      lines += `<line x1="0" y1="${y}" x2="800" y2="${y}"/>`;
    }
    mapGridRef.current.innerHTML = lines;
  }, []);

  const showQuote = (i: number) => {
    setQuoteFade(false);
    setTimeout(() => {
      setQuoteIndex(i);
      setQuoteFade(true);
    }, 300);
  };

  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open("http://wa.me/+919961536000", "_blank");
    setFormStatus("Opening appointment booking...");
    setFormStatusColor("var(--silver)");
    e.currentTarget.reset();
  };

  return (
    <>
      {/* Golden Glow Cursor Trail */}
      <canvas ref={canvasRef} id="glow-canvas" />

      {/* Scroll Progress Thread */}
      <div id="thread">
        <svg viewBox="0 0 60 1000" preserveAspectRatio="none">
          <path
            ref={threadPathRef}
            id="thread-path"
            d="
              M30,0
              C 38,40 22,80 30,120
              C 42,160 18,200 30,240
              C 42,280 18,320 30,360
              C 42,400 18,440 30,480

              C 50,510 62,550 50,580
              C 38,610 10,620 6,600
              C 2,580 8,555 20,545
              C 32,535 40,545 38,558
              C 36,568 28,568 26,560
              C 24,553 30,548 30,555

              C 30,570 16,590 10,610
              C 4,630 20,665 30,680

              C 42,720 18,760 30,800
              C 42,840 20,890 30,940
              C 36,965 26,985 30,1000
            "
          />
        </svg>
      </div>

      {/* Navigation */}
      <nav id="nav" className={isScrolled ? "scrolled" : ""}>
        <div className="logo">
          <Image
            src="/assets/10.png"
            alt="CURLS360"
            className="logo-img"
            width={32}
            height={32}
            priority
          />
          Curls360
        </div>
        <ul>
          <li>
            <a href="#about">Studio</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#gallery">Gallery</a>
          </li>
          <li>
            <a href="#visit">Visit</a>
          </li>
        </ul>
        <a href="http://wa.me/+919961536000" target="_blank" rel="noopener noreferrer" className="nav-cta">
          Book now
        </a>
      </nav>

      {/* Hero */}
      <header className="hero">
        <svg className="hero-spiral" viewBox="0 0 400 400">
          <path d="M200,200 m0,-140 a140,140 0 1,1 -1,0 M200,200 m0,-105 a105,105 0 1,0 -1,0 M200,200 m0,-70 a70,70 0 1,1 -1,0 M200,200 m0,-35 a35,35 0 1,0 -1,0" />
        </svg>
        <div className="hero-inner">
          <div className="eyebrow">Curl specialists since 2016</div>
          <h1>
            Every curl
            <br />
            has a <em>pattern.</em>
            <br />
            We read it.
          </h1>
          <p className="hero-sub">
            Curls360 is a studio built for texture — cuts, colour and treatments
            diagnosed to your hair type, not guessed at.
          </p>
          <p className="hero-sub">Makeup • Skin • Hair • Nails</p>
          <div className="hero-actions">
            <a href="http://wa.me/+919961536000" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book your appointment
            </a>
            <a href="#services" className="btn-text">
              View services
            </a>
          </div>
          <div className="hero-stats" ref={statsRef}>
            <div className="stat">
              <b>{stat1 > 0 ? `${stat1}+` : "4000+"}</b>
              <span>Curl transformations</span>
            </div>
            <div className="stat">
              <b>{stat2 > 0 ? `${stat2} yrs` : "5 yrs"}</b>
              <span>Texture expertise</span>
            </div>
            <div className="stat">
              <b>{stat3 > 0 ? `${stat3.toFixed(1)} / 5` : "4.6 / 5"}</b>
              <span>Client rating</span>
            </div>
          </div>
        </div>
      </header>

      {/* About */}
      <section className="about" id="about" style={{ position: "relative", overflow: "hidden" }}>
        <svg className="bg-spiral pos-top-right" viewBox="0 0 400 400">
          <path d="M200,200 m0,-140 a140,140 0 1,1 -1,0 M200,200 m0,-105 a105,105 0 1,0 -1,0 M200,200 m0,-70 a70,70 0 1,1 -1,0 M200,200 m0,-35 a35,35 0 1,0 -1,0" />
        </svg>
        <div className="wrap about-grid">
          <div className="about-media reveal">
            <video
              src="/assets/9.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
          <div className="about-copy reveal">
            <div className="eyebrow">The studio</div>
            <p>
              We stopped treating curls as a problem to fix in 2016 — and started
              treating them as a pattern to understand.
            </p>
            <p>
              Every stylist at Curls360 is trained in curl-by-curl cutting, so
              each strand falls exactly where it should when it dries. We work
              with wash-and-go routines, not against them, using diagnostics for
              porosity, density and curl pattern before a single scissor touches
              your hair.
            </p>
            <p>
              The result: definition that holds past day three, colour that
              doesn't fight your texture, and a studio where curly hair is
              finally the default, not the exception.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery" id="gallery" style={{ position: "relative", overflow: "hidden" }}>
        <svg className="bg-spiral pos-top-right" viewBox="0 0 400 400">
          <path d="M200,200 m0,-140 a140,140 0 1,1 -1,0 M200,200 m0,-105 a105,105 0 1,0 -1,0 M200,200 m0,-70 a70,70 0 1,1 -1,0 M200,200 m0,-35 a35,35 0 1,0 -1,0" />
        </svg>
        <div className="wrap">
          <div className="section-tag reveal">Gallery</div>
          <div className="label-row reveal">
            <h2 className="section-title">Recent work</h2>
            <p className="section-desc gallery-hint">Scroll to explore →</p>
          </div>
          <div className="gallery-track reveal">
            <a
              href="https://www.instagram.com/reel/DW5ja6OiYr1/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <video src="/assets/1.mp4" autoPlay loop muted playsInline />
              </div>
              <div className="cap">
                <span>Bridal Makeup</span>
                {/* <span>3B</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/reel/DVQIO47Elwk/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <video src="/assets/2.mp4" autoPlay loop muted playsInline />
              </div>
              <div className="cap">
                <span>Hair and Makeup</span>
                {/* <span>4A</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/p/DXtx2qoCewl/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <video src="/assets/3.mp4" autoPlay loop muted playsInline />
              </div>
              <div className="cap">
                <span>Curly Haircut and Coloring</span>
                {/* <span>3C</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/reel/DOD4irlkuhB/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <video src="/assets/4.mp4" autoPlay loop muted playsInline />
              </div>
              <div className="cap">
                <span>Customised Hairspa with frizzy hair treatment</span>
                {/* <span>3A</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/p/DTudyfdEjpb/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <img src="/assets/5.jpg" alt="Texture Diagnostic" />
              </div>
              <div className="cap">
                <span>Texture Diagnostic</span>
                {/* <span>4C</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/reel/DV53xvikp43/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <video src="/assets/6.mp4" autoPlay loop muted playsInline />
              </div>
              <div className="cap">
                <span>Deep Moisture Treatment</span>
                {/* <span>4B</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/reel/DXbYgttif23/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <video src="/assets/7.mp4" autoPlay loop muted playsInline />
              </div>
              <div className="cap">
                <span>Professional Makeup Service</span>
                {/* <span>2C</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/reel/DQdxTnzDVqS/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=="
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item tilt-card"
              onMouseMove={handleCardTilt}
              onMouseLeave={handleCardReset}
            >
              <div className="frame">
                <video src="/assets/8.mp4" autoPlay loop muted playsInline />
              </div>
              <div className="cap">
                <span>Volume & Layers</span>
                {/* <span>3B</span> */}
              </div>
            </a>
            <a
              href="https://www.instagram.com/curls360salon/"
              target="_blank"
              rel="noopener noreferrer"
              className="gallery-item explore-more-card"
            >
              <div className="explore-more-inner">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="24" r="23" stroke="white" strokeWidth="1.5" strokeOpacity="0.5"/>
                  <path d="M17 24h14M25 18l6 6-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="explore-label">Explore More</span>
                <span className="explore-sub">@curls360salon</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services" style={{ position: "relative", overflow: "hidden" }}>
        <svg className="bg-spiral pos-bottom-left" viewBox="0 0 400 400">
          <path d="M200,200 m0,-140 a140,140 0 1,1 -1,0 M200,200 m0,-105 a105,105 0 1,0 -1,0 M200,200 m0,-70 a70,70 0 1,1 -1,0 M200,200 m0,-35 a35,35 0 1,0 -1,0" />
        </svg>
        <div className="wrap">
          <div className="section-tag reveal">Services</div>
          <div className="label-row reveal">
            <h2 className="section-title">Built around your Hair pattern</h2>
            <p className="section-desc">
              From first diagnostic to final definition, every service starts
              with understanding how your curls actually behave.
            </p>
          </div>
          <div className="service-grid reveal">
            <div className="service-card tilt-card" onMouseMove={handleCardTilt} onMouseLeave={handleCardReset}>
              <div className="service-arrow">↗</div>
              <span className="service-num">01</span>
              <h3 className="service-name">Curl-by-curl cut</h3>
              <p className="service-desc">
                Dry cutting technique that shapes each curl individually for
                lasting definition and shrinkage-proof length.
              </p>
            </div>
            <div className="service-card tilt-card" onMouseMove={handleCardTilt} onMouseLeave={handleCardReset}>
              <div className="service-arrow">↗</div>
              <span className="service-num">02</span>
              <h3 className="service-name">Colour & gloss</h3>
              <p className="service-desc">
                Low-damage colour formulated for porous, textured hair —
                balayage, gloss and full-vivid work.
              </p>
            </div>
            <div className="service-card tilt-card" onMouseMove={handleCardTilt} onMouseLeave={handleCardReset}>
              <div className="service-arrow">↗</div>
              <span className="service-num">03</span>
              <h3 className="service-name">Deep treatment</h3>
              <p className="service-desc">
                Protein and moisture therapy tailored to your hair's porosity
                for lasting elasticity and shine.
              </p>
            </div>
            <div className="service-card tilt-card" onMouseMove={handleCardTilt} onMouseLeave={handleCardReset}>
              <div className="service-arrow">↗</div>
              <span className="service-num">04</span>
              <h3 className="service-name">Curly bridal styling</h3>
              <p className="service-desc">
                Wedding-day and event styling that keeps natural texture intact
                through trial and final look.
              </p>
            </div>
            <div className="service-card tilt-card" onMouseMove={handleCardTilt} onMouseLeave={handleCardReset}>
              <div className="service-arrow">↗</div>
              <span className="service-num">05</span>
              <h3 className="service-name">Curl education</h3>
              <p className="service-desc">
                One-on-one routine building — product, technique and diffusing,
                taught for your exact pattern.
              </p>
            </div>
            <div className="service-card tilt-card" onMouseMove={handleCardTilt} onMouseLeave={handleCardReset}>
              <div className="service-arrow">↗</div>
              <span className="service-num">06</span>
              <h3 className="service-name">Texture diagnostic</h3>
              <p className="service-desc">
                A 30-minute consult mapping porosity, density and pattern before
                any service begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" style={{ position: "relative", overflow: "hidden" }}>
        <svg className="bg-spiral pos-center-right" viewBox="0 0 400 400">
          <path d="M200,200 m0,-140 a140,140 0 1,1 -1,0 M200,200 m0,-105 a105,105 0 1,0 -1,0 M200,200 m0,-70 a70,70 0 1,1 -1,0 M200,200 m0,-35 a35,35 0 1,0 -1,0" />
        </svg>
        <div className="wrap">
          <svg className="quote-mark reveal" viewBox="0 0 44 44">
            <path d="M22,22 m0,-16 a16,16 0 1,1 -0.5,0" />
          </svg>
          <p
            className="quote reveal"
            id="quote-text"
            style={{
              opacity: quoteFade ? 1 : 0,
              transition: "opacity .4s ease",
            }}
          >
            {quotes[quoteIndex].text}
          </p>
          <p
            className="quote-author reveal"
            id="quote-author"
            style={{
              opacity: quoteFade ? 1 : 0,
              transition: "opacity .4s ease",
            }}
          >
            {quotes[quoteIndex].author}
          </p>
          <div className="t-dots">
            {quotes.map((_, i) => (
              <span
                key={i}
                className={i === quoteIndex ? "active" : ""}
                onClick={() => showQuote(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Visit / Location */}
      <section className="contact" id="visit">
        <div className="wrap">
          <div className="section-tag reveal">Visit</div>
          <div className="label-row reveal">
            <h2 className="section-title">Find the studio</h2>
          </div>
          <div className="contact-grid reveal">
            <div className="contact-info">
              <div className="info-row">
                <svg className="info-icon" viewBox="0 0 24 24">
                  <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.6" />
                </svg>
                <div>
                  <div className="info-title">Address</div>
                  <a
                    href="https://maps.app.goo.gl/ESHFpCDJXwFXFPQK7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-value small"
                  >
                    Above Subway Restaurant, Panampilly Nagar, Kochi<br />
                    Ernakulam, Kerala 682036, India
                  </a>
                </div>
              </div>
              <div className="info-row">
                <svg className="info-icon" viewBox="0 0 24 24">
                  <path d="M4 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L14 13l5 2v4a2 2 0 0 1-2 2C9.5 21 3 14.5 3 6a2 2 0 0 1 1-2z" />
                </svg>
                <div>
                  <div className="info-title">Phone</div>
                  <div className="info-value">+91 99615 36000</div>
                </div>
              </div>
              <div className="info-row">
                <svg className="info-icon" viewBox="0 0 24 24">
                  <path d="M3 6h18v12H3z" />
                  <path d="M3 6l9 7 9-7" />
                </svg>
                <div>
                  <div className="info-title">Email</div>
                  <div className="info-value">hello@curls360.com</div>
                </div>
              </div>
              <div className="info-row">
                <svg className="info-icon" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" />
                </svg>
                <div>
                  <div className="info-title">Hours</div>
                  <div className="info-value small">
                    Mon-Sat · 10:00 AM - 8:00 PM
                    <br />
                    Closed Sundays
                  </div>
                </div>
              </div>
            </div>
            <div
              className="map-panel"
              style={{ display: "block", relative: "relative" }}
            >
              <iframe
                src="https://maps.google.com/maps?q=Curls360+Salon+Panampilly+Nagar+Kochi+Kerala&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, position: "absolute", inset: 0, width: "100%", height: "100%", filter: "invert(90%) hue-rotate(180deg) saturate(0.5) brightness(0.85)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Curls360 Location"
              />
              <div className="map-label">
                <a href="https://maps.app.goo.gl/ESHFpCDJXwFXFPQK7" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                  Panampilly Nagar, Kochi ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section className="booking" id="book">
        <div className="wrap booking-grid">
          <div className="booking-copy reveal">
            <div className="eyebrow">Book</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(28px,3.4vw,40px)" }}
            >
              Reserve your chair
            </h2>
            <p>
              Appointments are confirmed within a few hours. First-time guests
              should book the texture diagnostic alongside any service.
            </p>
            <div className="booking-hours">
              <div>
                <span>Monday – Saturday</span>
                <span>10:00 AM – 8:00 PM</span>
              </div>
              <div>
                <span>Sunday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>
          <form className="reveal" onSubmit={handleBooking}>
            <div className="field">
              <label>Full name</label>
              <input type="text" placeholder="Your name" required />
            </div>
            <div className="field">
              <label>Phone</label>
              <input type="tel" placeholder="+91 00000 00000" required />
            </div>
            <div className="field">
              <label>Service</label>
              <select defaultValue="" required>
                <option value="" disabled>
                  Choose a service
                </option>
                <option>Curl-by-curl cut</option>
                <option>Colour & gloss</option>
                <option>Deep treatment</option>
                <option>Bridal styling</option>
                <option>Texture diagnostic</option>
              </select>
            </div>
            <div className="field">
              <label>Preferred date</label>
              <input type="date" required />
            </div>
            <div className="field full">
              <label>Notes (optional)</label>
              <textarea placeholder="Anything we should know about your curls"></textarea>
            </div>
            <div className="submit-row">
              <button type="submit" className="submit-btn">
                Request appointment
              </button>
              <span
                className="form-note"
                id="form-status"
                style={{ color: formStatusColor }}
              >
                {formStatus}
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo">
                <Image
                  src="/assets/10.png"
                  alt="Curls360"
                  className="logo-img"
                  width={32}
                  height={32}
                  priority
                />
                Curls360
              </div>
              <p>
                A studio for curl patterns — cut, coloured and cared for exactly
                as they grow.
              </p>
            </div>
            <div className="footer-cols">
              <div className="footer-col">
                <h4>Studio</h4>
                <a href="#about">About</a>
                <a href="#services">Services</a>
                <a href="#gallery">Gallery</a>
              </div>
              <div className="footer-col">
                <h4>Visit</h4>
                <a href="https://maps.app.goo.gl/ESHFpCDJXwFXFPQK7" target="_blank" rel="noopener noreferrer">Location</a>
                <a href="http://wa.me/+919961536000" target="_blank" rel="noopener noreferrer">Book online</a>
                <a href="tel:+919820044567">+91 99615 36000</a>
              </div>
              <div className="footer-col">
                <h4>Follow</h4>
                <a href="https://www.facebook.com/profile.php?id=61553101963052" target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href="https://www.instagram.com/curls360salon/" target="_blank" rel="noopener noreferrer">Instagram</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Curls360. All rights reserved.</span>
            <span>Panampilly Nagar , Kochi</span>
          </div>
        </div>
      </footer>

      {/* Video Lightbox Modal */}
      {activeMedia && (
        <div className="lightbox-backdrop" onClick={() => setActiveMedia(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            {activeMedia.isVideo ? (
              <video
                src={activeMedia.src}
                className="lightbox-media"
                controls
                autoPlay
                loop
                playsInline
              />
            ) : (
              <img
                src={activeMedia.src}
                alt={activeMedia.title}
                className="lightbox-media"
              />
            )}
            <div className="lightbox-header">
              <div className="lightbox-info">
                <h3>{activeMedia.title}</h3>
                <span>Pattern: {activeMedia.type}</span>
              </div>
              <button
                className="lightbox-close"
                onClick={() => setActiveMedia(null)}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
