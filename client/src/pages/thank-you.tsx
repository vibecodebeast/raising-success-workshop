import "./thank-you.css";

const PLATFORM_URL = "https://successformula.app/";

export default function ThankYou() {
  return (
    <div className="ty-page">
      {/* NAV */}
      <nav className="ty-nav">
        <div className="ty-nav-logo" data-testid="text-ty-logo">
          Success <span>Formula</span>
        </div>
      </nav>

      {/* CONFIRMATION SECTION */}
      <section className="ty-confirm">
        <div className="ty-confirm-inner">
          <div className="ty-check" data-testid="icon-success-check">
            <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg" width="52" height="52">
              <circle cx="26" cy="26" r="26" fill="#27AE60" fillOpacity="0.15"/>
              <circle cx="26" cy="26" r="25" stroke="#27AE60" strokeWidth="1.5"/>
              <path d="M15 27L22 34L37 19" stroke="#27AE60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="ty-headline" data-testid="text-ty-headline">You're registered.</h1>
          <p className="ty-mission" data-testid="text-ty-mission">
            One step closer to giving your young person the financial foundation school never taught them.
          </p>
          <p className="ty-sub" data-testid="text-ty-sub">
            Check your email for the exclusive webinar link sent from Shawn Lynch.
          </p>
          <div className="ty-event-card" data-testid="card-event-reminder">
            <div className="ty-event-row">
              <span className="ty-event-icon">📅</span>
              <span><strong>May 13th</strong> · Every Wednesday after · 7:00 PM Central</span>
            </div>
            <div className="ty-event-row">
              <span className="ty-event-icon">🎙️</span>
              <span>Hosted live by <strong>Shawn Lynch</strong></span>
            </div>
            <div className="ty-event-row">
              <span className="ty-event-icon">⏱️</span>
              <span>90 minutes — 60 min teaching, 30 min live Q&A</span>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 1: THE PROBLEM */}
      <section className="ty-slide ty-slide-problem">
        <div className="ty-slide-inner">
          <div className="ty-slide-left">
            <div className="ty-slide-eyebrow" data-testid="text-slide1-eyebrow">The Problem</div>
            <h2 className="ty-slide-headline" data-testid="text-slide1-headline">School doesn't teach MONEY.</h2>
            <div className="ty-problem-list">
              <div className="ty-problem-item" data-testid="text-problem-1">
                <span className="ty-problem-x">✕</span>
                <span>Not how to earn it</span>
              </div>
              <div className="ty-problem-item" data-testid="text-problem-2">
                <span className="ty-problem-x">✕</span>
                <span>Not how to keep it</span>
              </div>
              <div className="ty-problem-item" data-testid="text-problem-3">
                <span className="ty-problem-x">✕</span>
                <span>Not how to grow it</span>
              </div>
            </div>
          </div>
          <div className="ty-slide-right">
            <p className="ty-problem-consequence" data-testid="text-problem-consequence">
              So most people guess.<br />
              <strong>Guessing with money is expensive.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* SLIDE 2: WHO IT'S FOR */}
      <section className="ty-slide ty-slide-who">
        <div className="ty-slide-inner ty-slide-inner-col">
          <div className="ty-slide-eyebrow" data-testid="text-slide2-eyebrow">Who It's For</div>
          <h2 className="ty-slide-headline" data-testid="text-slide2-headline">Everyone has a role.</h2>
          <p className="ty-slide-sub" data-testid="text-slide2-sub">Same system. Different roles. One outcome.</p>
          <div className="ty-who-grid" data-testid="grid-who">
            <div className="ty-who-card" data-testid="card-who-young-people">
              <div className="ty-who-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3A9ED4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 1 8 8c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 8-8z"/></svg>
              </div>
              <div className="ty-who-age">Ages 14–17</div>
              <div className="ty-who-title">Young People</div>
              <div className="ty-who-tagline">BUILD IT EARLY. BUILD IT RIGHT.</div>
              <div className="ty-who-divider" />
              <ul className="ty-who-list">
                <li>Complete real-world missions</li>
                <li>Make first money moves</li>
                <li>Build confidence now</li>
              </ul>
            </div>
            <div className="ty-who-card" data-testid="card-who-young-adults">
              <div className="ty-who-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3A9ED4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
              </div>
              <div className="ty-who-age">Ages 18–23</div>
              <div className="ty-who-title">Young Adults</div>
              <div className="ty-who-tagline">NO FLUFF. REAL RESULTS.</div>
              <div className="ty-who-divider" />
              <ul className="ty-who-list">
                <li>Build income fast</li>
                <li>Own your decisions</li>
                <li>Stop guessing — start executing</li>
              </ul>
            </div>
            <div className="ty-who-card" data-testid="card-who-parents">
              <div className="ty-who-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3A9ED4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <div className="ty-who-age">For the Family</div>
              <div className="ty-who-title">Parents</div>
              <div className="ty-who-tagline">STAY CONNECTED. STAY INVOLVED.</div>
              <div className="ty-who-divider" />
              <ul className="ty-who-list">
                <li>See their progress</li>
                <li>Guide the process</li>
                <li>Support without doing it for them</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 3: WHAT CHANGES */}
      <section className="ty-slide ty-slide-changes">
        <div className="ty-slide-inner ty-slide-inner-col">
          <div className="ty-slide-eyebrow" data-testid="text-slide3-eyebrow">What Changes</div>
          <h2 className="ty-slide-headline ty-slide-headline-center" data-testid="text-slide3-headline">Over time, everything shifts.</h2>
          <div className="ty-changes-grid" data-testid="grid-changes">
            <div className="ty-changes-card" data-testid="card-changes-young-people">
              <div className="ty-changes-starting">Starting as</div>
              <div className="ty-changes-title">YOUNG PEOPLE<br />(14–17)</div>
              <div className="ty-changes-arrow">↓</div>
              <p className="ty-changes-outcome">Become confident — in their decisions, their value, and their future.</p>
            </div>
            <div className="ty-changes-card" data-testid="card-changes-young-adults">
              <div className="ty-changes-starting">Starting as</div>
              <div className="ty-changes-title">YOUNG ADULTS<br />(18–23)</div>
              <div className="ty-changes-arrow">↓</div>
              <p className="ty-changes-outcome">Become capable — financially independent and no longer guessing.</p>
            </div>
            <div className="ty-changes-card" data-testid="card-changes-families">
              <div className="ty-changes-starting">Starting as</div>
              <div className="ty-changes-title">FAMILIES</div>
              <div className="ty-changes-arrow">↓</div>
              <p className="ty-changes-outcome">Stay aligned — same language, same system, same direction.</p>
            </div>
          </div>
          <div className="ty-changes-bottom" data-testid="text-changes-bottom">
            Everyone understands <strong>MONEY.</strong>
          </div>
        </div>
      </section>

      {/* SECOND CTA */}
      <section className="ty-second-cta">
        <div className="ty-second-cta-inner">
          <p className="ty-second-cta-label">See what's waiting after the webinar.</p>
          <a
            href={PLATFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ty-cta-btn"
            data-testid="link-learn-platform"
          >
            Explore the Success Formula Platform
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ty-footer">
        <div className="ty-footer-logo">Success <span>Formula</span></div>
        <div className="ty-footer-copy" data-testid="text-ty-footer">
          &copy; 2026 Shawn Lynch &middot; All rights reserved
        </div>
      </footer>
    </div>
  );
}
