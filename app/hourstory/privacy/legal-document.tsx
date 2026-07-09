/* eslint-disable react/no-unescaped-entities */
const CONTACT_EMAIL = "fyizannn@gmail.com";
const LAST_UPDATED = "July 5, 2026";

export function LegalDocument() {
  return (
    <section className="pt-16 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
          HourStory — Privacy Policy &amp; Terms of Service
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-10">
          <p>
            HourStory is operated by Faizan Gillani ("<strong>we</strong>,"
            "<strong>us</strong>," "<strong>our</strong>," "
            <strong>HourStory</strong>"). This document has two parts:
          </p>
          <ol>
            <li>
              <a href="#privacy-policy">Privacy Policy</a> — what we collect,
              why, and your rights.
            </li>
            <li>
              <a href="#terms-of-service">Terms of Service</a> — the rules for
              using the app.
            </li>
          </ol>
          <p>
            Both apply to the HourStory mobile application (iOS and Android)
            and any related services (collectively, the "App" or "Service").
            By creating an account or using the App, you agree to both.
          </p>
          <p>
            If you have questions at any point, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>

          {/* Table of contents */}
          <section>
            <h2>Table of Contents</h2>
            <p>
              <strong>Privacy Policy</strong>
            </p>
            <ul>
              <li><a href="#1-overview">1. Overview</a></li>
              <li><a href="#2-information-we-collect">2. Information We Collect</a></li>
              <li><a href="#3-information-we-do-not-collect">3. Information We Do Not Collect</a></li>
              <li><a href="#4-how-we-use-your-information">4. How We Use Your Information</a></li>
              <li><a href="#5-legal-bases-for-processing">5. Legal Bases for Processing (EEA/UK/Switzerland)</a></li>
              <li><a href="#6-how-your-content-is-shared">6. How Your Content Is Shared</a></li>
              <li><a href="#7-third-party-service-providers">7. Third-Party Service Providers</a></li>
              <li><a href="#8-push-notifications">8. Push Notifications</a></li>
              <li><a href="#9-data-retention">9. Data Retention</a></li>
              <li><a href="#10-deleting-your-data">10. Deleting Your Data</a></li>
              <li><a href="#11-data-security">11. Data Security</a></li>
              <li><a href="#12-international-data-transfers">12. International Data Transfers</a></li>
              <li><a href="#13-your-privacy-rights">13. Your Privacy Rights</a></li>
              <li><a href="#14-california-privacy-rights">14. California Privacy Rights (CCPA/CPRA)</a></li>
              <li><a href="#15-european-privacy-rights">15. European Privacy Rights (GDPR/UK GDPR)</a></li>
              <li><a href="#16-childrens-privacy">16. Children's Privacy</a></li>
              <li><a href="#17-tracking-and-advertising">17. Tracking &amp; Advertising</a></li>
              <li><a href="#18-changes-to-this-privacy-policy">18. Changes to This Privacy Policy</a></li>
              <li><a href="#19-privacy-contact">19. Privacy Contact</a></li>
            </ul>
            <p>
              <strong>Terms of Service</strong>
            </p>
            <ul>
              <li><a href="#20-acceptance-of-terms">20. Acceptance of Terms</a></li>
              <li><a href="#21-eligibility">21. Eligibility</a></li>
              <li><a href="#22-your-account">22. Your Account</a></li>
              <li><a href="#23-description-of-the-service">23. Description of the Service</a></li>
              <li><a href="#24-partner-pairing-and-shared-content">24. Partner Pairing &amp; Shared Content</a></li>
              <li><a href="#25-subscriptions-trials-and-payments">25. Subscriptions, Trials &amp; Payments</a></li>
              <li><a href="#26-your-content-and-license-grant">26. Your Content &amp; License Grant</a></li>
              <li><a href="#27-acceptable-use">27. Acceptable Use</a></li>
              <li><a href="#28-intellectual-property">28. Intellectual Property</a></li>
              <li><a href="#29-third-party-services-and-links">29. Third-Party Services &amp; Links</a></li>
              <li><a href="#30-termination">30. Termination</a></li>
              <li><a href="#31-disclaimer-of-warranties">31. Disclaimer of Warranties</a></li>
              <li><a href="#32-limitation-of-liability">32. Limitation of Liability</a></li>
              <li><a href="#33-indemnification">33. Indemnification</a></li>
              <li><a href="#34-governing-law-and-dispute-resolution">34. Governing Law &amp; Dispute Resolution</a></li>
              <li><a href="#35-apple-app-store-terms">35. Apple App Store Terms</a></li>
              <li><a href="#36-google-play-terms">36. Google Play Terms</a></li>
              <li><a href="#37-severability-and-entire-agreement">37. Severability &amp; Entire Agreement</a></li>
              <li><a href="#38-changes-to-these-terms">38. Changes to These Terms</a></li>
              <li><a href="#39-contact">39. Contact</a></li>
            </ul>
          </section>

          <hr />

          <h1 id="privacy-policy">Privacy Policy</h1>

          <section>
            <h2 id="1-overview">1. Overview</h2>
            <p>
              HourStory is a private, two-person journal. It exists so you and
              one paired partner can capture small moments — a photo, a short
              video, a voice note, a few words — throughout the day, and see
              each other's day unfold hour by hour. There is no public feed,
              no stranger discovery, no algorithmic timeline, and no
              advertising.
            </p>
            <p>
              We designed HourStory around a simple principle:{" "}
              <strong>
                collect as little as possible, share it with no one but the
                two of you, and never sell it.
              </strong>{" "}
              This policy explains exactly what that means in practice.
            </p>
            <p>
              This policy is written to comply with the Apple App Store
              Review Guidelines, Google Play's Developer Program Policies
              (including the Data Safety and User Data Policy requirements),
              the EU/UK General Data Protection Regulation ("GDPR"/"UK
              GDPR"), the California Consumer Privacy Act as amended by the
              California Privacy Rights Act ("CCPA/CPRA"), and the U.S.
              Children's Online Privacy Protection Act ("COPPA").
            </p>
          </section>

          <section>
            <h2 id="2-information-we-collect">2. Information We Collect</h2>
            <p>
              <strong>a. Account information.</strong> When you sign up, we
              collect your name, email address, and a password. Your password
              is processed by Firebase Authentication and is never visible to
              us in plain text.
            </p>
            <p>
              <strong>b. Your content.</strong> The photos, short videos,
              voice notes, text entries, and captions you create ("Snaps"),
              plus the messages, photos, videos, and voice notes you send in
              your shared chat thread with your paired partner ("Messages").
            </p>
            <p>
              <strong>c. Partner-pairing data.</strong> A unique invite code
              generated for your account, and — once you pair — your
              partner's user ID (not their email or password), the date you
              paired, and (if applicable) when your shared free-trial period
              started.
            </p>
            <p>
              <strong>d. Presence &amp; device data.</strong> The approximate
              time you last opened the app ("last seen"), your device's UTC
              time-zone offset (so your partner's hourly timeline lines up
              correctly with your local time), and a device push-notification
              token (see <a href="#8-push-notifications">Section 8</a>).
            </p>
            <p>
              <strong>e. Subscription status.</strong> Whether your account
              is on the free tier, a paid plan, or the honeymoon trial, and —
              if you subscribe — a subscription identifier from Apple/Google
              and RevenueCat used to verify your entitlement.{" "}
              <strong>
                We do not receive or store your credit card, debit card, or
                full payment details
              </strong>{" "}
              — those are collected and processed directly by Apple (App
              Store) or Google (Google Play) under their own privacy
              policies.
            </p>
            <p>
              <strong>
                f. Biometric authentication (optional, on-device only).
              </strong>{" "}
              If you enable App Lock with Face ID, Touch ID, or your device
              passcode, authentication is handled entirely by your device's
              operating system.{" "}
              <strong>
                HourStory never receives, transmits, or stores your biometric
                data or facial/fingerprint templates
              </strong>{" "}
              — your device simply tells our app "yes" or "no."
            </p>
            <p>
              <strong>g. Customer support communications.</strong> If you
              email us, we retain that correspondence to help you and to
              improve the app.
            </p>
          </section>

          <section>
            <h2 id="3-information-we-do-not-collect">
              3. Information We Do Not Collect
            </h2>
            <p>
              To be equally explicit about what we deliberately avoid:
            </p>
            <ul>
              <li><strong>No location or GPS data.</strong> We do not request or use your device's location.</li>
              <li><strong>No location metadata in photos.</strong> EXIF location data embedded in photos is stripped before upload.</li>
              <li><strong>No advertising identifiers.</strong> We do not collect IDFA (iOS), Android Advertising ID, or any identifier used for cross-app/cross-site advertising.</li>
              <li><strong>No contacts, calendar, or other app data.</strong> HourStory does not request access to your address book, calendar, or other apps' data.</li>
              <li><strong>No browsing history or web tracking.</strong></li>
              <li><strong>No health, financial, or government-ID data.</strong></li>
              <li><strong>No analytics or crash-reporting SDKs</strong> are currently integrated into the app, so no behavioral analytics profile is built from your usage.</li>
            </ul>
          </section>

          <section>
            <h2 id="4-how-we-use-your-information">
              4. How We Use Your Information
            </h2>
            <p>We use the information above only to:</p>
            <ul>
              <li>Create and secure your account, and let you sign in.</li>
              <li>Let you and your paired partner see each other's Snaps and Messages, and no one else's.</li>
              <li>Generate and validate invite codes so two people can pair.</li>
              <li>Show accurate hourly timestamps across time zones.</li>
              <li>Deliver push notifications about your partner's activity (new Snaps, reactions, messages).</li>
              <li>Process and validate your subscription/trial status.</li>
              <li>Respond to support requests.</li>
              <li>Maintain the security, integrity, and reliability of the Service (e.g., detecting abuse of the security rules that protect your data).</li>
            </ul>
            <p>
              We do <strong>not</strong> use your content or account data to
              train third-party AI models, to build an advertising profile,
              or to sell or rent to data brokers.
            </p>
          </section>

          <section>
            <h2 id="5-legal-bases-for-processing">
              5. Legal Bases for Processing (EEA/UK/Switzerland)
            </h2>
            <p>
              If you are located in the European Economic Area, the United
              Kingdom, or Switzerland, we process your personal data under
              the following legal bases:
            </p>
            <ul>
              <li><strong>Performance of a contract</strong> — to provide the core pairing, capture, and messaging features you signed up for.</li>
              <li><strong>Consent</strong> — for optional features you affirmatively opt into, such as push notifications, App Lock, or starting the honeymoon trial.</li>
              <li><strong>Legitimate interests</strong> — to secure the Service, prevent abuse, and maintain reliability, balanced against your rights.</li>
              <li><strong>Legal obligation</strong> — where we must retain or disclose information to comply with law.</li>
            </ul>
          </section>

          <section>
            <h2 id="6-how-your-content-is-shared">
              6. How Your Content Is Shared
            </h2>
            <p>
              Your Snaps and Messages are visible <strong>only</strong> to you
              and the single partner you are currently paired with.
              Specifically:
            </p>
            <ul>
              <li>Content marked <strong>Private mode</strong> is visible only to you — never to your partner, regardless of pairing status.</li>
              <li>There is no public feed, explore page, or search that surfaces any user's content to anyone outside their pair.</li>
              <li>Our backend security rules are scoped so that even other authenticated HourStory users cannot read your profile, Snaps, or Messages unless they are your linked partner (and, for Private-mode Snaps, not even then).</li>
              <li>If you unpair from a partner, they immediately lose access to future content; previously shared Snaps and the shared chat thread are only fully removed if either of you deletes your account (see <a href="#10-deleting-your-data">Section 10</a>).</li>
            </ul>
          </section>

          <section>
            <h2 id="7-third-party-service-providers">
              7. Third-Party Service Providers
            </h2>
            <p>
              We use the following service providers to operate HourStory.
              Each acts as a data processor on our behalf under its own
              security and privacy commitments — none of them are permitted
              to use your data for their own advertising purposes.
            </p>
            <table>
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Purpose</th>
                  <th>Data involved</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Google Firebase</strong> (Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, Cloud Messaging)</td>
                  <td>Account sign-in, database, media storage, backend logic, push delivery</td>
                  <td>Account info, content, device push tokens</td>
                </tr>
                <tr>
                  <td><strong>RevenueCat</strong></td>
                  <td>Subscription/entitlement management</td>
                  <td>Subscription status, anonymized purchase/receipt identifiers</td>
                </tr>
                <tr>
                  <td><strong>Apple App Store / Google Play Billing</strong></td>
                  <td>Payment processing</td>
                  <td>Payment details (held entirely by Apple/Google, not by us)</td>
                </tr>
              </tbody>
            </table>
            <p>
              We do not use any advertising network, analytics-for-advertising
              SDK, or data broker.
            </p>
          </section>

          <section>
            <h2 id="8-push-notifications">8. Push Notifications</h2>
            <p>
              If you allow notifications, your device receives a push token
              which we store so we can notify you when your partner captures
              a Snap, reacts to one of yours, or sends a message. You can
              disable notifications at any time in your device settings;
              doing so stops future pushes and we remove the token when you
              sign out.
            </p>
          </section>

          <section>
            <h2 id="9-data-retention">9. Data Retention</h2>
            <p>
              We retain your account information and content for as long as
              your account is active, so the core pairing and history
              features work as intended. If you delete your account, your
              data is deleted as described in{" "}
              <a href="#10-deleting-your-data">Section 10</a>. We may retain
              minimal information (such as an email address) where necessary
              to comply with legal obligations, resolve disputes, or enforce
              our agreements.
            </p>
          </section>

          <section>
            <h2 id="10-deleting-your-data">10. Deleting Your Data</h2>
            <p>
              You can permanently delete your account at any time from{" "}
              <strong>Settings → Delete Account</strong>. Deleting your
              account:
            </p>
            <ul>
              <li>Removes your shared chat thread with your partner (for both of you) and unpairs you from them.</li>
              <li>Permanently deletes every Snap you created, including its stored photo/video/voice media.</li>
              <li>Permanently deletes your profile document (name, email, invite code, subscription status, device tokens).</li>
              <li>Removes your Firebase Authentication record.</li>
            </ul>
            <p>
              <strong>
                This action is immediate and cannot be undone.
              </strong>{" "}
              Your partner's own Snaps and profile are not affected, other
              than losing the pairing link and the shared chat history.
            </p>
          </section>

          <section>
            <h2 id="11-data-security">11. Data Security</h2>
            <p>We protect your data with:</p>
            <ul>
              <li>Encryption in transit (TLS) for all traffic between the app and our backend.</li>
              <li>Backend security rules that scope every read and write to the content's owner and, where applicable, their linked partner only — enforced at the database level, not just in the app's UI.</li>
              <li>Password-based re-authentication required before sensitive actions like account deletion.</li>
              <li>No storage of raw payment card data on our systems.</li>
            </ul>
            <p>
              No method of transmission or storage is 100% secure, and we
              cannot guarantee absolute security, but we design every part of
              the system around minimizing what could ever be exposed.
            </p>
          </section>

          <section>
            <h2 id="12-international-data-transfers">
              12. International Data Transfers
            </h2>
            <p>
              Our infrastructure (Google Firebase / Google Cloud) may process
              and store data in the United States or other countries where
              Google operates data centers. Where required, such transfers
              rely on appropriate safeguards, such as standard contractual
              clauses, as implemented by our service providers.
            </p>
          </section>

          <section>
            <h2 id="13-your-privacy-rights">13. Your Privacy Rights</h2>
            <p>
              Regardless of where you live, you may contact us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> to:
            </p>
            <ul>
              <li>Request a copy of the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request deletion of your data (or use in-app account deletion directly).</li>
              <li>Withdraw consent for optional features (e.g., notifications).</li>
              <li>Ask questions about how your data is handled.</li>
            </ul>
            <p>
              We will respond within the time required by applicable law
              (generally within 30 days).
            </p>
          </section>

          <section>
            <h2 id="14-california-privacy-rights">
              14. California Privacy Rights (CCPA/CPRA)
            </h2>
            <p>If you are a California resident, you have the right to:</p>
            <ul>
              <li>Know what personal information we collect, use, and disclose.</li>
              <li>Request deletion of your personal information.</li>
              <li>Correct inaccurate personal information.</li>
              <li>Opt out of the "sale" or "sharing" of personal information — <strong>we do not sell or share your personal information</strong>, so no opt-out action is necessary, but you may still submit a request for confirmation.</li>
              <li>Not receive discriminatory treatment for exercising your privacy rights.</li>
            </ul>
            <p>
              We do not sell personal information as defined by the
              CCPA/CPRA, and have not done so in the preceding 12 months.
            </p>
          </section>

          <section>
            <h2 id="15-european-privacy-rights">
              15. European Privacy Rights (GDPR/UK GDPR)
            </h2>
            <p>
              If you are in the EEA, UK, or Switzerland, you additionally
              have the right to:
            </p>
            <ul>
              <li>Access, rectify, or erase your personal data ("right to be forgotten").</li>
              <li>Restrict or object to certain processing.</li>
              <li>Data portability — receive your data in a structured, machine-readable format.</li>
              <li>Lodge a complaint with your local data protection supervisory authority.</li>
            </ul>
          </section>

          <section>
            <h2 id="16-childrens-privacy">16. Children's Privacy</h2>
            <p>
              HourStory is not directed at children and is not intended for
              use by anyone under <strong>13 years old</strong> (the age
              threshold under COPPA). If you are in the EEA/UK and your
              country sets a higher age of digital consent (up to 16), you
              must have parental permission to use the Service. We do not
              knowingly collect personal information from children below the
              applicable minimum age. If we learn that we have, we will
              delete it promptly — contact us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you
              believe this has happened.
            </p>
          </section>

          <section>
            <h2 id="17-tracking-and-advertising">
              17. Tracking &amp; Advertising
            </h2>
            <p>
              HourStory does not track you across other companies' apps or
              websites, does not use advertising identifiers, and does not
              serve third-party ads. Because we do not track users for
              advertising purposes, the App does not require an App Tracking
              Transparency (ATT) prompt on iOS.
            </p>
          </section>

          <section>
            <h2 id="18-changes-to-this-privacy-policy">
              18. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy as the app evolves. If we
              make material changes, we will update the "Last updated" date
              above and, where appropriate, notify you in the app. Continued
              use of HourStory after an update means you accept the revised
              policy.
            </p>
          </section>

          <section>
            <h2 id="19-privacy-contact">19. Privacy Contact</h2>
            <p>
              Questions, requests, or concerns about your privacy:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </section>

          <hr />

          <h1 id="terms-of-service">Terms of Service</h1>

          <section>
            <h2 id="20-acceptance-of-terms">20. Acceptance of Terms</h2>
            <p>
              By creating an account or otherwise using HourStory, you agree
              to be bound by these Terms of Service and the Privacy Policy
              above. If you do not agree, do not use the App.
            </p>
          </section>

          <section>
            <h2 id="21-eligibility">21. Eligibility</h2>
            <p>
              You must be at least <strong>13 years old</strong> to use
              HourStory (or the minimum age of digital consent in your
              country, if higher). By using the App, you represent that you
              meet this requirement and that you have the legal capacity to
              enter into these Terms.
            </p>
          </section>

          <section>
            <h2 id="22-your-account">22. Your Account</h2>
            <p>You are responsible for:</p>
            <ul>
              <li>Providing accurate information when you sign up.</li>
              <li>Keeping your password confidential and secure.</li>
              <li>All activity that occurs under your account.</li>
              <li>Notifying us promptly at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you suspect unauthorized access to your account.</li>
            </ul>
          </section>

          <section>
            <h2 id="23-description-of-the-service">
              23. Description of the Service
            </h2>
            <p>
              HourStory lets you capture "Snaps" (photos, short videos, voice
              notes, or text) tied to specific hours of your day, pair with
              one partner, and view each other's day. It includes an
              optional shared chat, a "Private mode" for entries only you can
              see, and optional premium features described in{" "}
              <a href="#25-subscriptions-trials-and-payments">Section 25</a>.
              We may add, change, or remove features at any time.
            </p>
          </section>

          <section>
            <h2 id="24-partner-pairing-and-shared-content">
              24. Partner Pairing &amp; Shared Content
            </h2>
            <ul>
              <li>Pairing is initiated by sharing your unique invite code with one other person, who must not already be paired with someone else.</li>
              <li>Once paired, non-private Snaps and chat Messages are visible to both of you. By pairing, you consent to this sharing.</li>
              <li>You may unpair at any time from Settings. Unpairing stops future sharing, but does not retroactively delete content your partner already had access to unless one of you deletes your account.</li>
              <li>You are solely responsible for confirming the identity and consent of the person you pair with. HourStory has no way to verify real-world relationships between paired accounts.</li>
            </ul>
          </section>

          <section>
            <h2 id="25-subscriptions-trials-and-payments">
              25. Subscriptions, Trials &amp; Payments
            </h2>
            <p>
              <strong>a. Free tier.</strong> HourStory is free to use with
              limited access to certain features (e.g., a capped number of
              videos, edits, and other "taste" allowances described in the
              app).
            </p>
            <p>
              <strong>b. Honeymoon trial.</strong> Newly paired couples may be
              offered a <strong>14-day full-feature trial</strong>
              ("Honeymoon"). This trial:
            </p>
            <ul>
              <li>Requires <strong>no payment method</strong> and is not a paid subscription of any kind.</li>
              <li>Only begins when a user explicitly taps "Start" on the offer screen — it is never started automatically.</li>
              <li>Automatically ends after 14 days, at which point both accounts return to the free tier. <strong>Nothing is ever charged as a result of the Honeymoon trial.</strong></li>
              <li>Can only be started once per pairing.</li>
            </ul>
            <p>
              <strong>c. Premium subscription plans.</strong> We offer the
              following paid plans (prices shown in USD; actual price is set
              by the App Store/Play Store for your region and currency):
            </p>
            <table>
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Price</th>
                  <th>Billing</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Yearly</td>
                  <td>$49.99/year</td>
                  <td>Auto-renewing</td>
                  <td>May include a free trial period at signup, shown at purchase</td>
                </tr>
                <tr>
                  <td>Monthly</td>
                  <td>$8.99/month</td>
                  <td>Auto-renewing</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>Lifetime</td>
                  <td>$99.99 one-time</td>
                  <td>Non-renewing</td>
                  <td>One-time purchase, no recurring charge</td>
                </tr>
              </tbody>
            </table>
            <p>
              <strong>d. Auto-renewal.</strong> Yearly and Monthly plans{" "}
              <strong>automatically renew</strong> unless auto-renew is
              turned off at least 24 hours before the end of the current
              billing period. Your payment method (Apple ID or Google Play
              account) will be charged for renewal within 24 hours prior to
              the end of the current period, at the price then in effect
              (you will be notified in advance of any price increase as
              required by law).
            </p>
            <p>
              <strong>
                e. Managing or cancelling your subscription.
              </strong>{" "}
              Subscriptions are billed and managed by Apple or Google, not by
              HourStory directly. To manage or cancel:
            </p>
            <ul>
              <li><strong>iOS:</strong> Settings → [your name] → Subscriptions.</li>
              <li><strong>Android:</strong> Google Play Store → Profile → Payments &amp; subscriptions → Subscriptions.</li>
            </ul>
            <p>
              <strong>f. Refunds.</strong> All purchases are subject to the
              refund policies of the App Store or Google Play, as applicable.
              We do not process refunds directly.
            </p>
            <p>
              <strong>g. Shared ("via partner") premium.</strong> If one
              partner in a pair has an active paid subscription, both paired
              accounts receive premium access for as long as the pairing and
              the subscription remain active. Premium access ends for both
              accounts if the subscription lapses or the pair unlinks.
            </p>
          </section>

          <section>
            <h2 id="26-your-content-and-license-grant">
              26. Your Content &amp; License Grant
            </h2>
            <p>
              You retain ownership of all content you create in HourStory. By
              uploading a Snap or Message, you grant HourStory a limited,
              worldwide, non-exclusive license solely to store, process, and
              display that content to you and your paired partner, for as
              long as necessary to provide the Service. This license ends
              when the relevant content or your account is deleted.
            </p>
          </section>

          <section>
            <h2 id="27-acceptable-use">27. Acceptable Use</h2>
            <p>
              You agree to use HourStory only for lawful, personal purposes,
              and not to:
            </p>
            <ul>
              <li>Upload content that is illegal, obscene, harassing, defamatory, or that violates another person's rights (including privacy or intellectual property rights).</li>
              <li>Pair with, or attempt to pair with, someone without their knowledge or consent.</li>
              <li>Attempt to access another user's account, content, or data without authorization, or attempt to circumvent the app's security or entitlement systems.</li>
              <li>Reverse-engineer, decompile, or scrape the App, or use automated means to access it outside its intended interface.</li>
              <li>Use the App in any way that violates applicable law.</li>
            </ul>
            <p>
              We reserve the right to suspend or terminate accounts that
              violate these terms.
            </p>
          </section>

          <section>
            <h2 id="28-intellectual-property">28. Intellectual Property</h2>
            <p>
              The HourStory name, logo, app design, and underlying software
              are owned by us and protected by intellectual property laws.
              These Terms do not grant you any right to use our branding
              except as necessary to use the App as intended.
            </p>
          </section>

          <section>
            <h2 id="29-third-party-services-and-links">
              29. Third-Party Services &amp; Links
            </h2>
            <p>
              The App relies on third-party infrastructure described in{" "}
              <a href="#7-third-party-service-providers">Section 7</a>. We
              are not responsible for the availability, content, or practices
              of third-party services beyond our reasonable control.
            </p>
          </section>

          <section>
            <h2 id="30-termination">30. Termination</h2>
            <p>
              You may stop using HourStory, or delete your account, at any
              time. We may suspend or terminate your access if you violate
              these Terms, if required by law, or if we discontinue the
              Service, with notice where practicable.
            </p>
          </section>

          <section>
            <h2 id="31-disclaimer-of-warranties">
              31. Disclaimer of Warranties
            </h2>
            <p>
              THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE," WITHOUT
              WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING
              WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
              PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE APP
              WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE.{" "}
              <strong>
                KEEP YOUR OWN BACKUPS OF ANY CONTENT THAT MATTERS TO YOU
              </strong>{" "}
              — we are not liable for lost or corrupted content.
            </p>
          </section>

          <section>
            <h2 id="32-limitation-of-liability">
              32. Limitation of Liability
            </h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, HOURSTORY AND FAIZAN
              GILLANI SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
              SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF
              DATA, CONTENT, GOODWILL, OR PROFITS, ARISING FROM YOUR USE OF
              THE APP, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
              OUR TOTAL AGGREGATE LIABILITY FOR ANY CLAIM ARISING FROM THESE
              TERMS OR THE APP SHALL NOT EXCEED THE GREATER OF (A) THE AMOUNT
              YOU PAID US IN THE 12 MONTHS BEFORE THE CLAIM, OR (B) TWENTY
              U.S. DOLLARS ($20).
            </p>
            <p>
              Some jurisdictions do not allow the exclusion or limitation of
              certain damages, so some of the above limitations may not apply
              to you, and nothing in these Terms limits any right that cannot
              be limited under applicable law.
            </p>
          </section>

          <section>
            <h2 id="33-indemnification">33. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless HourStory and Faizan
              Gillani from any claims, damages, losses, or expenses
              (including reasonable legal fees) arising from your violation
              of these Terms, your content, or your misuse of the App.
            </p>
          </section>

          <section>
            <h2 id="34-governing-law-and-dispute-resolution">
              34. Governing Law &amp; Dispute Resolution
            </h2>
            <p>
              These Terms are intended to apply globally and should be
              interpreted in a manner consistent with general,
              internationally recognized principles of contract and
              consumer-protection law. Nothing in this section overrides any
              mandatory consumer-protection right you have under the law of
              your own country or state of residence, which will always take
              precedence where these Terms conflict with it.
            </p>
            <p>
              Before pursuing a formal claim, you agree to first contact us
              at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> so we
              can try to resolve the issue informally. If a dispute cannot be
              resolved informally, it should be resolved in the courts or
              dispute-resolution forum applicable to your place of residence,
              applying the consumer-protection law that would ordinarily
              apply to you as a consumer in that location, to the extent such
              rights cannot be waived.
            </p>
          </section>

          <section>
            <h2 id="35-apple-app-store-terms">35. Apple App Store Terms</h2>
            <p>
              If you downloaded HourStory from the Apple App Store, the
              following additional terms apply and, in the event of any
              conflict, take precedence for App Store users:
            </p>
            <ul>
              <li>This agreement is between you and HourStory (Faizan Gillani) only, not with Apple Inc. ("Apple"). Apple is not responsible for the App or its content.</li>
              <li>Your license to use the App is a non-transferable license to use it only on an Apple-branded device that you own or control, as permitted by the App Store's Usage Rules.</li>
              <li>Apple has no obligation to provide maintenance or support for the App.</li>
              <li>In the event of any failure of the App to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price (if any) for the App to you; to the maximum extent permitted by law, Apple has no other warranty obligation with respect to the App.</li>
              <li>Apple is not responsible for addressing any claims by you or a third party relating to the App, including product liability claims, claims that the App fails to conform to legal or regulatory requirements, and claims arising under consumer protection or similar legislation.</li>
              <li>Apple is not responsible for the investigation, defense, settlement, or discharge of any third-party claim that the App infringes that third party's intellectual property rights.</li>
              <li>You represent that you are not located in a country subject to a U.S. Government embargo, and that you are not on any U.S. Government list of prohibited or restricted parties.</li>
              <li>Apple, and Apple's subsidiaries, are third-party beneficiaries of these Terms, and upon your acceptance, Apple has the right to enforce these Terms against you as a third-party beneficiary.</li>
            </ul>
          </section>

          <section>
            <h2 id="36-google-play-terms">36. Google Play Terms</h2>
            <p>
              If you downloaded HourStory from Google Play, your use is also
              subject to the Google Play Terms of Service. In-app purchases
              made through Google Play are governed by Google Play's own
              payment terms in addition to{" "}
              <a href="#25-subscriptions-trials-and-payments">Section 25</a>{" "}
              above.
            </p>
          </section>

          <section>
            <h2 id="37-severability-and-entire-agreement">
              37. Severability &amp; Entire Agreement
            </h2>
            <p>
              If any provision of these Terms is found unenforceable, the
              remaining provisions remain in full force. These Terms,
              together with the Privacy Policy, constitute the entire
              agreement between you and us regarding the App, superseding
              any prior agreements.
            </p>
          </section>

          <section>
            <h2 id="38-changes-to-these-terms">38. Changes to These Terms</h2>
            <p>
              We may update these Terms as the App evolves. If we make
              material changes, we will update the "Last updated" date and,
              where appropriate, notify you in the app. Continued use after
              an update means you accept the revised Terms.
            </p>
          </section>

          <section>
            <h2 id="39-contact">39. Contact</h2>
            <p>
              Questions about these Terms or the Privacy Policy:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
