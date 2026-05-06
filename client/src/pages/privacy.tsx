import { Link } from "wouter";
import "./legal.css";

export default function Privacy() {
  return (
    <div className="legal-page">
      <nav className="legal-nav">
        <Link href="/">Success Formula</Link>
        <div className="legal-nav-links">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </nav>

      <main className="legal-container">
        <div className="legal-eyebrow">Legal</div>
        <h1>Privacy Policy</h1>
        <p className="legal-meta">Last updated: May 6, 2026</p>

        <p>
          Success Formula ("we," "us," or "our") respects your privacy. This Privacy
          Policy explains what information we collect, how we use it, and the choices
          you have. It covers our website, our chat widget, and any SMS messages we
          send you.
        </p>

        <h2>1. Information We Collect</h2>
        <p>When you interact with us, we may collect:</p>
        <ul>
          <li><strong>Contact information</strong> — first name, last name, email address, mobile phone number — submitted through our chat widget or registration forms.</li>
          <li><strong>Conversation content</strong> — messages you send to us via chat or SMS.</li>
          <li><strong>Workshop attendance</strong> — whether you registered for and/or attended a live session.</li>
          <li><strong>Technical data</strong> — IP address, browser type, device type, referring URL, and timestamps.</li>
          <li><strong>Marketing attribution</strong> — UTM parameters indicating how you found us.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To send the live workshop link, reminders, and replays you requested.</li>
          <li>To respond to questions you initiate via our chat widget or SMS.</li>
          <li>To send transactional updates (registration confirmations, schedule changes).</li>
          <li>To send promotional messages about future workshops, programs, and resources — only if you've opted in.</li>
          <li>To improve our website, content, and services.</li>
          <li>To comply with legal obligations.</li>
        </ul>

        <h2>3. SMS / Text Messaging</h2>
        <div className="legal-callout">
          <p>
            <strong>Mobile information is not shared.</strong> No mobile information will be shared with third
            parties or affiliates for marketing or promotional purposes. Information sharing to
            subcontractors in support services, such as customer service, is permitted. All other
            categories of information exclude text messaging originator opt-in data and consent — this
            information will not be shared with any third parties.
          </p>
        </div>
        <p>
          When you provide your phone number and start a conversation with us, you give express
          written consent to receive recurring transactional and promotional SMS messages from
          Success Formula. Message frequency varies. Message and data rates may apply.
        </p>
        <p>
          You can opt out at any time by replying <strong>STOP</strong> to any text message you receive
          from us. Reply <strong>HELP</strong> for assistance, or contact us at the email address below.
          See our <Link href="/terms">Terms &amp; SMS Terms</Link> for full details.
        </p>

        <h2>4. How We Share Information</h2>
        <p>
          We do not sell your personal information. We share information only with:
        </p>
        <ul>
          <li><strong>Service providers</strong> who help us operate the business — including our CRM (HighLevel), email and SMS delivery providers (Twilio), and webinar platform (WebinarJam). These providers are contractually bound to use your information only as needed to provide their services.</li>
          <li><strong>Legal authorities</strong> when required by law, subpoena, or to protect our rights.</li>
        </ul>

        <h2>5. Your Choices</h2>
        <ul>
          <li><strong>Email</strong> — every marketing email contains an unsubscribe link.</li>
          <li><strong>SMS</strong> — reply STOP to any message to unsubscribe immediately.</li>
          <li><strong>Access &amp; deletion</strong> — email us at <a href="mailto:support@vibecodebeast.com">support@vibecodebeast.com</a> to request a copy of your data or to have it deleted.</li>
        </ul>

        <h2>6. Data Retention</h2>
        <p>
          We retain your information for as long as needed to provide the services you requested
          and to comply with legal obligations. Once you opt out, we retain a minimum record of
          your opt-out request to ensure we honor it.
        </p>

        <h2>7. Security</h2>
        <p>
          We use commercially reasonable safeguards to protect your information. No system is
          perfectly secure, and we cannot guarantee absolute security.
        </p>

        <h2>8. Children's Privacy</h2>
        <p>
          Our services are intended for parents and guardians (adults aged 18+). We do not
          knowingly collect personal information directly from children under 13.
        </p>

        <h2>9. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The "Last updated" date at the top
          reflects the most recent change. Material changes will be communicated by email or via
          a notice on this page.
        </p>

        <h2>10. Contact</h2>
        <p>
          Questions about this Privacy Policy? Contact us at{" "}
          <a href="mailto:support@vibecodebeast.com">support@vibecodebeast.com</a>.
        </p>
      </main>

      <div className="legal-footer">
        &copy; 2026 Shawn Lynch / Success Formula. All rights reserved.
      </div>
    </div>
  );
}
