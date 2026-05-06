import { Link } from "wouter";
import "./legal.css";

export default function Terms() {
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
        <h1>Terms of Service &amp; SMS Terms</h1>
        <p className="legal-meta">Last updated: May 6, 2026</p>

        <p>
          These Terms of Service ("Terms") govern your use of the Success Formula website,
          chat widget, and any SMS communications you receive from us. By using our services,
          you agree to these Terms.
        </p>

        <h2>1. Workshop Access</h2>
        <p>
          The Raising Success Workshop is a free live event hosted by Shawn Lynch every
          Wednesday at 7:00 PM Central Time. Registration is required. Replays may or may not
          be made available at our discretion.
        </p>

        <h2>2. Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Provide false, inaccurate, or misleading information.</li>
          <li>Impersonate another person.</li>
          <li>Use our chat widget or SMS channels to send unsolicited, harassing, or unlawful content.</li>
          <li>Attempt to interfere with the operation of our website or services.</li>
        </ul>

        <h2>3. SMS / Text Messaging Terms</h2>

        <div className="legal-callout">
          <p>
            <strong>Express written consent.</strong> When you submit your phone number through
            our chat widget or any opt-in form, you provide your express written consent to
            receive recurring transactional and promotional SMS text messages from Success
            Formula at the mobile number you provided.
          </p>
        </div>

        <h3>Program description</h3>
        <p>
          The Success Formula SMS program sends workshop reminders, replay links, registration
          confirmations, and occasional promotional messages about upcoming workshops and
          programs.
        </p>

        <h3>Message frequency</h3>
        <p>
          Message frequency varies based on your engagement, but typically does not exceed
          <strong> 8 messages per month</strong>.
        </p>

        <h3>Message and data rates</h3>
        <p>
          <strong>Message and data rates may apply.</strong> Standard message and data rates
          from your mobile carrier apply to all SMS communications. Success Formula does not
          charge any fee for sending or receiving messages.
        </p>

        <h3>Opt-out</h3>
        <p>
          You can opt out of the SMS program at any time. Text <strong>STOP</strong> to any
          message you receive from Success Formula. After you send STOP, we will send you a
          confirmation message and you will no longer receive SMS messages from us. If you want
          to rejoin, sign up again via our chat widget — you'll receive the same opt-in message
          and can confirm.
        </p>

        <h3>Help</h3>
        <p>
          Text <strong>HELP</strong> to any message you receive from Success Formula to receive
          help information. You may also email{" "}
          <a href="mailto:support@vibecodebeast.com">support@vibecodebeast.com</a> at any time.
        </p>

        <h3>Supported carriers</h3>
        <p>
          Supported carriers include AT&amp;T, T-Mobile, Verizon Wireless, Sprint, Boost,
          Cricket, MetroPCS, U.S. Cellular, Virgin Mobile, and most other major U.S. carriers.
          Carriers are not liable for delayed or undelivered messages.
        </p>

        <h3>Eligibility</h3>
        <p>
          You must be at least 18 years old and the account holder, or have the account
          holder's permission, to opt in to the SMS program. You represent that the mobile
          number you provided is yours.
        </p>

        <h2>4. Privacy</h2>
        <p>
          Your use of our services is also governed by our{" "}
          <Link href="/privacy">Privacy Policy</Link>, which describes how we collect, use, and
          share your information.
        </p>

        <h2>5. Intellectual Property</h2>
        <p>
          All content on this website — including text, graphics, logos, and the Success
          Formula and M.O.N.E.Y. frameworks — is the property of Shawn Lynch and Success
          Formula, and is protected by U.S. copyright and trademark law. You may not reproduce
          or redistribute it without written permission.
        </p>

        <h2>6. Disclaimer</h2>
        <p>
          The information provided in our workshops and through our communications is for
          educational purposes only and is not financial, legal, tax, or investment advice.
          Consult a qualified professional before making decisions based on what you learn.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, Success Formula and Shawn Lynch are not
          liable for any indirect, incidental, special, consequential, or punitive damages
          arising from your use of our services.
        </p>

        <h2>8. Changes</h2>
        <p>
          We may update these Terms from time to time. The "Last updated" date at the top
          reflects the most recent change. Continued use of our services after a change
          constitutes acceptance of the updated Terms.
        </p>

        <h2>9. Contact</h2>
        <p>
          Questions about these Terms? Contact us at{" "}
          <a href="mailto:support@vibecodebeast.com">support@vibecodebeast.com</a>.
        </p>
      </main>

      <div className="legal-footer">
        &copy; 2026 Shawn Lynch / Success Formula. All rights reserved.
      </div>
    </div>
  );
}
