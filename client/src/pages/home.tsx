import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import "./home.css";

// May 13 2026 7:00 PM CDT = May 14 2026 00:00 UTC (CDT is UTC-5)
const LAUNCH_DATE_MS = Date.UTC(2026, 4, 14, 0, 0, 0);

function getWednesdayTarget(): { isTonight: boolean; targetMs: number } {
  const now = Date.now();
  const nowDate = new Date(now);

  const chicagoWeekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    weekday: "short",
  }).format(nowDate);

  // It's Wednesday in Chicago — show "Tonight"
  if (chicagoWeekday === "Wed") {
    return { isTonight: true, targetMs: 0 };
  }

  // Before launch: always count down to May 13th
  if (now < LAUNCH_DATE_MS) {
    return { isTonight: false, targetMs: LAUNCH_DATE_MS };
  }

  // After launch: find the next upcoming Wednesday
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayOfWeek = dayNames.indexOf(chicagoWeekday);
  const daysUntil = ((3 - dayOfWeek + 7) % 7) || 7;

  const approxTarget = new Date(now + daysUntil * 86400000);

  const chicagoDateStr = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(approxTarget);

  const [y, m, d] = chicagoDateStr.split("-").map(Number);

  const noonUTC = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const chicagoNoonHour = parseInt(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      hour: "2-digit",
      hour12: false,
    }).format(noonUTC),
    10
  );
  const utcOffsetHours = 12 - chicagoNoonHour;
  const targetMs = Date.UTC(y, m - 1, d, 19 + utcOffsetHours, 0, 0);
  return { isTonight: false, targetMs };
}

function Countdown() {
  const [cdState, setCdState] = useState<{
    isTonight: boolean;
    days: string; hrs: string; min: string; sec: string;
  }>({ isTonight: false, days: "--", hrs: "--", min: "--", sec: "--" });

  useEffect(() => {
    function update() {
      const { isTonight, targetMs } = getWednesdayTarget();
      if (isTonight) {
        setCdState({ isTonight: true, days: "--", hrs: "--", min: "--", sec: "--" });
        return;
      }
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setCdState({ isTonight: false, days: "00", hrs: "00", min: "00", sec: "00" });
        return;
      }
      const dd = Math.floor(diff / 86400000);
      const hh = Math.floor((diff % 86400000) / 3600000);
      const mm = Math.floor((diff % 3600000) / 60000);
      const ss = Math.floor((diff % 60000) / 1000);
      setCdState({
        isTonight: false,
        days: String(dd).padStart(2, "0"),
        hrs: String(hh).padStart(2, "0"),
        min: String(mm).padStart(2, "0"),
        sec: String(ss).padStart(2, "0"),
      });
    }
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  if (cdState.isTonight) {
    return (
      <div className="countdown-box">
        <div className="cd-label">Webinar is tonight</div>
        <div className="cd-tonight" data-testid="text-countdown-tonight">Tonight at 7 PM CST</div>
      </div>
    );
  }

  return (
    <div className="countdown-box">
      <div className="cd-label">Webinar starts in</div>
      <div className="cd-timer">
        <div className="cd-block"><span className="cd-num" data-testid="text-countdown-days">{cdState.days}</span><span className="cd-unit">Days</span></div>
        <span className="cd-sep">:</span>
        <div className="cd-block"><span className="cd-num" data-testid="text-countdown-hrs">{cdState.hrs}</span><span className="cd-unit">Hrs</span></div>
        <span className="cd-sep">:</span>
        <div className="cd-block"><span className="cd-num" data-testid="text-countdown-min">{cdState.min}</span><span className="cd-unit">Min</span></div>
        <span className="cd-sep">:</span>
        <div className="cd-block"><span className="cd-num" data-testid="text-countdown-sec">{cdState.sec}</span><span className="cd-unit">Sec</span></div>
      </div>
    </div>
  );
}

function LogoMark({ size = "hero" }: { size?: "hero" | "footer" }) {
  return (
    <div className={`sf-logo sf-logo-${size}`}>
      <div className="sf-title">
        <span className="sf-white">SUCCESS </span><span className="sf-blue">FORMULA</span>
      </div>
      <div className="sf-divider" />
      <div className="sf-sub">RAISING SUCCESS WORKSHOP</div>
    </div>
  );
}

function CheckSvg() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.5" width="10" height="10">
      <polyline points="1.5,6 4.5,9 10.5,3" />
    </svg>
  );
}

function SocialProofPopup() {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nearBottom, setNearBottom] = useState(false);

  const notifications = [
    { name: "Sarah from Austin, TX", action: "just registered", time: "2 min ago" },
    { name: "David from Miami, FL", action: "just reserved a spot", time: "4 min ago" },
    { name: "Jessica from Denver, CO", action: "just registered", time: "6 min ago" },
    { name: "Marcus from Chicago, IL", action: "just reserved a spot", time: "8 min ago" },
    { name: "Amanda from Seattle, WA", action: "just registered", time: "10 min ago" },
    { name: "Renee from New York, NY", action: "just reserved a spot", time: "11 min ago" },
    { name: "Lauren from Atlanta, GA", action: "just registered", time: "13 min ago" },
    { name: "Brandon from Houston, TX", action: "just reserved a spot", time: "15 min ago" },
    { name: "Tamara from Charlotte, NC", action: "just registered", time: "17 min ago" },
    { name: "Kevin from Phoenix, AZ", action: "just reserved a spot", time: "19 min ago" },
    { name: "Monica from Detroit, MI", action: "just registered", time: "21 min ago" },
    { name: "James from Memphis, TN", action: "just reserved a spot", time: "23 min ago" },
    { name: "Alicia from Las Vegas, NV", action: "just registered", time: "25 min ago" },
    { name: "Derrick from Baltimore, MD", action: "just reserved a spot", time: "27 min ago" },
    { name: "Stephanie from Columbus, OH", action: "just registered", time: "29 min ago" },
    { name: "Tony from San Antonio, TX", action: "just reserved a spot", time: "31 min ago" },
    { name: "Nikki from Indianapolis, IN", action: "just registered", time: "33 min ago" },
    { name: "Greg from Nashville, TN", action: "just reserved a spot", time: "35 min ago" },
    { name: "Carla from Sacramento, CA", action: "just registered", time: "38 min ago" },
    { name: "Eric from Jacksonville, FL", action: "just reserved a spot", time: "41 min ago" },
    { name: "Tonya from Kansas City, MO", action: "just registered", time: "44 min ago" },
    { name: "Raymond from Richmond, VA", action: "just reserved a spot", time: "47 min ago" },
    { name: "Felicia from Milwaukee, WI", action: "just registered", time: "50 min ago" },
    { name: "Andre from Minneapolis, MN", action: "just reserved a spot", time: "54 min ago" },
    { name: "Crystal from Raleigh, NC", action: "just registered", time: "58 min ago" },
    { name: "Jerome from Oakland, CA", action: "just reserved a spot", time: "1 hr ago" },
    { name: "Vanessa from Louisville, KY", action: "just registered", time: "1 hr ago" },
    { name: "Darnell from New Orleans, LA", action: "just reserved a spot", time: "1 hr ago" },
    { name: "Priya from Frisco, TX", action: "just registered", time: "2 hrs ago" },
    { name: "Michelle from St. Louis, MO", action: "just reserved a spot", time: "2 hrs ago" },
  ];

  useEffect(() => {
    const checkScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      setNearBottom(docHeight - scrollBottom < 200);
    };
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  useEffect(() => {
    const showInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % notifications.length);
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    }, 45000);

    const initialTimeout = setTimeout(() => {
      setVisible(true);
      setTimeout(() => setVisible(false), 5000);
    }, 12000);

    return () => {
      clearInterval(showInterval);
      clearTimeout(initialTimeout);
    };
  }, []);

  const notif = notifications[currentIndex];

  return (
    <div className={`social-proof-popup ${visible && !nearBottom ? "social-proof-visible" : ""}`} data-testid="text-social-proof">
      <div className="social-proof-icon">
        <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14"><path d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm3.4 6.2L7.2 10.4c-.2.2-.4.2-.6 0L4.6 8.4c-.2-.2-.2-.5 0-.7s.5-.2.7 0l1.7 1.7 3.8-3.9c.2-.2.5-.2.7 0s.1.5-.1.7z"/></svg>
      </div>
      <div className="social-proof-content">
        <div className="social-proof-name">{notif.name}</div>
        <div className="social-proof-action">{notif.action} <span>{notif.time}</span></div>
      </div>
    </div>
  );
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

function ScrollReveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`scroll-reveal ${isVisible ? "scroll-reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "faq-open" : ""}`} data-testid={`faq-${question.slice(0, 20).replace(/\s/g, "-").toLowerCase()}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{question}</span>
        <svg
          className={`faq-chevron ${open ? "faq-chevron-open" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          width="18"
          height="18"
        >
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </button>
      <div className={`faq-answer ${open ? "faq-answer-open" : ""}`}>
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const tickerItems = [
    "M — Money",
    "O — Ownership",
    "N — Network",
    "E — Execution",
    "Y — Your Value",
    "The runway is shorter than you think.",
    "Most parents wish they had this at 14.",
    "Real-world ready. Not test-day ready.",
  ];

  const faqData = [
    {
      question: "Is this really free?",
      answer: "Yes, 100%. There is no cost to attend, no credit card required, and no hidden fees. We believe every parent deserves access to this information."
    },
    {
      question: "What ages is this for?",
      answer: "This workshop is built for parents of young people ages 14–23. If your young person is in that window, this is for you."
    },
    {
      question: "I can't make it live. Will there be a replay?",
      answer: "Show up live. There's no replay. Shawn answers questions live in the Q&A — that part alone is worth the seat."
    },
    {
      question: "Do I need to prepare anything?",
      answer: "Just show up with notes ready. If your young person is between 14–23, sit and watch with them — parents tell us this is the best part."
    },
    {
      question: "What makes this different from other money programs?",
      answer: "Most programs start with saving money. We start with identity — because a young person who believes they can create value naturally wants to learn to manage it. That's the M.O.N.E.Y. sequence, in order. Plus AI as a real skill, not a buzzword."
    },
    {
      question: "How long is the session?",
      answer: "90 minutes total: about 60 minutes of teaching with Shawn, followed by 30 minutes of live Q&A where you can ask anything specific to your family's situation."
    }
  ];

  return (
    <div className="webinar-page">
      {/* SOCIAL PROOF POPUP */}
      <SocialProofPopup />

      {/* ANNOUNCEMENT BAR */}
      <div className="announcement-bar" data-testid="text-announcement-bar">
        <div className="live-dot"></div>
        <span>Free workshop&nbsp;&nbsp;·&nbsp;&nbsp;Every Wednesday starting May 13th&nbsp;&nbsp;·&nbsp;&nbsp;7pm CT</span>
      </div>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero-funnel">
          <div className="hero-center">
            <div className="hero-logo" data-testid="text-hero-logo">
              <LogoMark size="hero" />
            </div>
            <h1>Your kid's runway to the real world <span className="accent">is shorter than you think.</span></h1>
            <p className="hero-sub">In 90 minutes, I'll show you exactly what your young person needs to learn before adulthood — and the framework most parents wish they had at 14, not 30. Five skills. One system. — <strong>Shawn Lynch</strong></p>
            <p className="hero-ai-line">Plus how we teach AI as a real-world skill — because the next generation that masters it has the unfair advantage.</p>

            <div className="hero-timing" data-testid="text-hero-timing">
              <span className="hero-timing-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>Starts May 13 · Every Wednesday</span>
              <span className="hero-timing-div" />
              <span className="hero-timing-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>7:00 PM Central</span>
              <span className="hero-timing-div" />
              <span className="hero-timing-chip">90 min · Free · No replay</span>
            </div>

            <div className="hero-countdown-wrap">
              <Countdown />
            </div>

            <div className="hero-social-proof" data-testid="text-social-proof">
              <div className="hero-sp-avatars">
                {[["MR","#5BB8E8"],["JT","#27ae60"],["KL","#e88a5b"],["AP","#a855f7"],["SW","#5BB8E8"]].map(([init,color],i) => (
                  <div key={i} className="hero-sp-avatar" style={{background:`${color}22`,color,borderColor:"var(--dark)",marginLeft: i===0?"0":"-8px"}}>{init}</div>
                ))}
              </div>
              <div className="hero-sp-text"><strong>Parents are already inside</strong> — and asking themselves why nobody taught them this at 14</div>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTOS BAND */}
      <div className="photos-band">
        <div className="photo-cell"><img src="/images/photo1-new.jpeg" alt="Shawn presenting to audience" /></div>
        <div className="photo-cell"><img src="/images/photo3.jpeg" alt="Shawn Lynch speaking to audience" /></div>
      </div>

      {/* MARQUEE TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {tickerItems.map((item, i) => (
            <span className="ticker-item" key={`a-${i}`}>
              <span className="ticker-dot" style={{ marginRight: 10 }}></span>{item}
            </span>
          ))}
          {tickerItems.map((item, i) => (
            <span className="ticker-item" key={`b-${i}`}>
              <span className="ticker-dot" style={{ marginRight: 10 }}></span>{item}
            </span>
          ))}
        </div>
      </div>

      {/* YOUR HOST */}
      <section className="host-section">
        <div className="host-section-inner">
          <div className="host-photo-col">
            <div className="host-photo-wrap">
              <img src="/images/shawn-headshot.png" alt="Shawn Lynch" className="host-photo" data-testid="img-shawn-host" />
              <div className="host-photo-caption">
                <div><strong>Shawn Lynch</strong> — $150 Million CEO</div>
                <div>Founder, Success Formula</div>
              </div>
            </div>
          </div>
          <div className="host-copy-col">
            <div className="host-eyebrow" data-testid="text-host-eyebrow">Your Host</div>
            <h2 className="host-headline">My name is <span className="host-headline-accent">Shawn Lynch.</span></h2>
            <blockquote className="host-quote">
              My business portfolio does over $150 million a year. None of it matters more than what I'm building for the next generation — because I watched too many smart kids walk into adulthood with no idea how the real world actually works.
            </blockquote>
            <p className="host-body">
              I built this workshop because school was never designed to teach what actually matters in adulthood. Not how money works. Not how to build something. Not how to communicate, lead, or create real value. And definitely not AI — the single most important tool reshaping every industry right now, and the one most adults have no idea what to do with.
            </p>
            <p className="host-body" style={{marginTop:"12px"}}>
              I learned all of this the hard way. Teens and young adults don't have to.
            </p>
            <div className="host-stats">
              <div className="host-stat" data-testid="stat-community">
                <div className="host-stat-val">Growing</div>
                <div className="host-stat-label">Parent community</div>
              </div>
              <div className="host-stat" data-testid="stat-skills">
                <div className="host-stat-val">5</div>
                <div className="host-stat-label">Core skills in MONEY</div>
              </div>
              <div className="host-stat" data-testid="stat-age">
                <div className="host-stat-val">14–23</div>
                <div className="host-stat-label">Target age range</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE COVER */}
      <section className="section-white">
        <div className="section-inner">
          <ScrollReveal>
            <div className="section-label">Session breakdown</div>
            <h2 className="section-title">The 5 skills they <span>don't teach in school</span></h2>
            <p className="section-sub">The MONEY framework. Five skills, one operating system — the one most adults wish they'd been handed at 14.</p>
          </ScrollReveal>
          <div className="cover-grid">
            <ScrollReveal delay={0} className="cover-cell">
              <div className="cover-card" data-testid="card-cover-1">
                <div className="cover-num">M: Money</div>
                <div className="cover-title">Earn it. Keep it. Grow it.</div>
                <div className="cover-body">How money actually works — assets vs. liabilities, compounding, investing basics — and why most adults never figure this out. Your young person learns to see money as a tool, not a goal.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100} className="cover-cell">
              <div className="cover-card" data-testid="card-cover-2">
                <div className="cover-num">O: Ownership &amp; N: Network</div>
                <div className="cover-title">Own it. Build it. Meet the right people.</div>
                <div className="cover-body">Entrepreneurial thinking and problem-solving so your young person creates value, not just earns a paycheck. Plus the network skills to build real relationships and position themselves in the right rooms.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200} className="cover-cell">
              <div className="cover-card" data-testid="card-cover-3">
                <div className="cover-num">E: Execution</div>
                <div className="cover-title">Plan it. Start it. Finish it.</div>
                <div className="cover-body">Ideas are worthless without follow-through. We build the habits of a Mini CEO: goal setting, time management, project completion. Finishing what they start is a skill. We teach it.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300} className="cover-cell">
              <div className="cover-card" data-testid="card-cover-4">
                <div className="cover-num">Y: Your Value</div>
                <div className="cover-title">Find it. Build it. Sell it.</div>
                <div className="cover-body">Identity before income. Your young person discovers what makes them unique, how to lead themselves, and how to communicate their value to the world, starting now, not at 30.</div>
              </div>
            </ScrollReveal>
          </div>

          <div className="ai-card">
            <div className="ai-card-left">
              <div className="ai-card-eyebrow"><span className="ai-card-dash">—</span> + AI</div>
              <h3 className="ai-card-headline">Every skill above gets <span className="ai-card-highlight">10x more powerful</span> when your teen knows how to use AI.</h3>
              <p className="ai-card-body">The world your teen is entering runs on it. We don't teach AI as a subject. We weave it into every session so they leave knowing how to actually use it. Not because it's trendy. Because their future depends on it.</p>
            </div>
            <div className="ai-card-right">
              <div className="ai-card-stat">
                <div className="ai-card-stat-num">65%</div>
                <div className="ai-card-stat-label">of jobs today's teens will work don't exist yet</div>
              </div>
              <div className="ai-card-divider" />
              <div className="ai-card-stat">
                <div className="ai-card-stat-num ai-card-stat-num-sm">1 Tool</div>
                <div className="ai-card-stat-label">separates those who keep up from those who don't</div>
              </div>
            </div>
          </div>

          {/* TAKEAWAY PANEL */}
          <ScrollReveal delay={100}>
            <div className="takeaway-row">
              <div className="takeaway-label">You'll leave this session with</div>
              <div className="takeaway-grid">
                <div className="takeaway-item">
                  <div className="takeaway-check"><CheckSvg /></div>
                  <span>Why most young people are being set up to fail financially, and what you can do about it starting this week</span>
                </div>
                <div className="takeaway-item">
                  <div className="takeaway-check"><CheckSvg /></div>
                  <span>The <strong>M.O.N.E.Y. framework</strong>: the 5 skills that determine your young person's future (none of them are taught in school)</span>
                </div>
                <div className="takeaway-item">
                  <div className="takeaway-check"><CheckSvg /></div>
                  <span>How <strong>identity and self-leadership</strong> come before money, and why getting this order wrong is why most people stay stuck</span>
                </div>
                <div className="takeaway-item">
                  <div className="takeaway-check"><CheckSvg /></div>
                  <span>The real difference between <strong>assets and liabilities</strong>, explained in a way a 14-year-old actually understands and remembers</span>
                </div>
                <div className="takeaway-item">
                  <div className="takeaway-check"><CheckSvg /></div>
                  <span>Why <strong>entrepreneurship isn't about making money</strong>, and how flipping that one idea unlocks everything else</span>
                </div>
                <div className="takeaway-item">
                  <div className="takeaway-check"><CheckSvg /></div>
                  <span>How we're using <strong>AI as a skill</strong> inside Success Formula, and why it's now non-negotiable for any young person's future</span>
                </div>
                <div className="takeaway-item">
                  <div className="takeaway-check"><CheckSvg /></div>
                  <span>What you can do <strong>this week, at home</strong>, to start building the Success Formula habits with your young person</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <div className="divider-line"></div>

      {/* WHO THIS IS FOR */}
      <section className="section-off">
        <div className="section-inner">
          <ScrollReveal>
            <div className="section-label">Who this is for</div>
            <h2 className="section-title">This workshop was built for <span>three types of parents</span></h2>
            <p className="section-sub">If you see yourself in any of these, reach out below.</p>
          </ScrollReveal>
          <div className="attend-grid">
            <ScrollReveal delay={0}>
              <div className="attend-card" data-testid="card-attend-1">
                <div className="attend-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                </div>
                <div className="attend-title">The Frustrated Parent</div>
                <div className="attend-body">You've tried to teach your young person about money or business but nothing has stuck. You know school isn't enough but you don't have a system. This workshop hands you the framework.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="attend-card" data-testid="card-attend-2">
                <div className="attend-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg>
                </div>
                <div className="attend-title">The Motivated Starter</div>
                <div className="attend-body">You believe your young person is capable of more than the standard path. You're looking for the right framework to unlock it. You're 90 minutes from having it.</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div className="attend-card" data-testid="card-attend-3">
                <div className="attend-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2"/></svg>
                </div>
                <div className="attend-title">The Parent Who's Already Started</div>
                <div className="attend-body">You've been doing things right but want to systematize it. You want a complete framework, the right community, and a leader to help your young person go further than you ever could alone.</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-dark">
        <div className="section-inner">
          <ScrollReveal>
            <div className="section-label" style={{ color: "var(--blue)" }}>Social proof</div>
            <h2 className="section-title light">What parents are <span>saying</span></h2>
            <p className="section-sub light" style={{ marginBottom: 48 }}>Real responses from parents who attended the last live workshop.</p>
          </ScrollReveal>
          <div className="testi-grid">
            <ScrollReveal delay={0}>
              <div className="testi-card" data-testid="card-testimonial-1">
                <div className="testi-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <div className="testi-quote">"I went in expecting a generic money webinar and walked away rethinking everything. My 16-year-old sat with me the whole time and was asking questions before Shawn even finished. We started that same week."</div>
                <div className="testi-author">
                  <div className="testi-avatar">MR</div>
                  <div>
                    <div className="testi-name">Marcus R.</div>
                    <div className="testi-role">Father of a 16-year-old</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <div className="testi-card" data-testid="card-testimonial-2">
                <div className="testi-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <div className="testi-quote">"We tried one of the exercises at dinner that same night and my 15-year-old came up with four real business ideas on her own. I'm not exaggerating. She hasn't stopped talking about it and that was three weeks ago."</div>
                <div className="testi-author">
                  <div className="testi-avatar">JT</div>
                  <div>
                    <div className="testi-name">Jasmine T.</div>
                    <div className="testi-role">Mother of a 15-year-old</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div className="testi-card" data-testid="card-testimonial-3">
                <div className="testi-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <div className="testi-quote">"Honestly I got a little emotional. I kept thinking about all the years I wasted figuring this out on my own. My daughter is 14. She gets to start now and that feels like the best thing I've done for her."</div>
                <div className="testi-author">
                  <div className="testi-avatar">KL</div>
                  <div>
                    <div className="testi-name">Keisha L.</div>
                    <div className="testi-role">Mother of 14 and 17-year-olds</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-off">
        <div className="section-inner">
          <ScrollReveal>
            <div className="section-label">Common Questions</div>
            <h2 className="section-title">Everything you need to <span>know</span></h2>
            <p className="section-sub">Quick answers to the questions we hear most.</p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="faq-list">
              {faqData.map((faq, i) => (
                <FAQItem key={i} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="final-cta-inner">
          <ScrollReveal>
            <h2>Most parents wait. <span>You're not most parents.</span></h2>
            <p>You're here because you already feel the runway closing. Come Wednesday — I'll show you exactly what's missing and how we fix it together.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* CHAT CTA + SMS CONSENT */}
      <section className="chat-cta" id="chat" data-testid="section-chat-cta">
        <div className="chat-cta-inner">
          <ScrollReveal>
            <div className="chat-cta-eyebrow">Have questions?</div>
            <h2 className="chat-cta-headline">Chat with our team — we usually reply in minutes.</h2>
            <p className="chat-cta-body">
              Tap the chat bubble in the bottom corner of this page to send us a message. Drop your name and mobile number, ask anything about the workshop or the M.O.N.E.Y. framework, and someone from our team will text you back personally.
            </p>
            <div className="chat-cta-consent" data-testid="text-sms-consent">
              <strong>SMS consent:</strong> By providing your mobile number in the chat and starting a conversation with us, you give your express written consent to receive recurring transactional and promotional SMS messages from Success Formula at the number you provided. Message frequency varies — typically up to 8 messages per month. <strong>Message and data rates may apply.</strong> Reply <strong>STOP</strong> at any time to unsubscribe. Reply <strong>HELP</strong> for help. See our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">SMS Terms</Link> for full details.
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="webinar-footer">
        <div className="footer-inner">
          <div className="footer-logo" data-testid="text-footer-logo">
            <LogoMark size="footer" />
          </div>
          <p className="footer-tagline">A free live workshop for parents who want to give their 14–23 year old the financial and life skills school never taught — using the M.O.N.E.Y. framework and AI as a real-world tool.</p>
          <div className="footer-divider" />
          <div className="footer-links" data-testid="footer-links">
            <Link href="/privacy">Privacy Policy</Link>
            <span className="footer-link-sep">·</span>
            <Link href="/terms">Terms &amp; SMS Terms</Link>
            <span className="footer-link-sep">·</span>
            <a href="mailto:support@vibecodebeast.com">Contact</a>
          </div>
          <div className="footer-copy" data-testid="text-footer-copy">&copy; 2026 Shawn Lynch &middot; All rights reserved &middot; Free to attend. No purchase required.</div>
        </div>
      </footer>
    </div>
  );
}
