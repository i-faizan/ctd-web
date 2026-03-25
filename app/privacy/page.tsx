/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy — Couple Todo",
  description:
    "Privacy policy for the Together - Couple Todo app and website. Learn how we collect, use, and protect your data.",
  path: "/privacy",
});

const APP_NAME = "Together - Couple Todo";
const CONTACT_EMAIL = "privacy@coupletodo.com";
const LAST_UPDATED = "March 21, 2026";

export default function PrivacyPage() {
  return (
    <section className="pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-12">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-10">
          {/* Intro */}
          <p>
            {APP_NAME} ("we", "our", or "us") is committed to protecting your
            privacy. This Privacy Policy explains how we collect, use, disclose,
            and safeguard your information when you use our mobile application{" "}
            {APP_NAME} (the "App") and the website at coupletodo.com (the
            "Website"). Please read this policy carefully. By using the App or
            Website, you agree to the practices described herein.
          </p>

          {/* 1 */}
          <section>
            <h2>1. Information We Collect</h2>

            <h3>1.1 Information You Provide Directly</h3>
            <ul>
              <li>Account registration information: name, email address, and password.</li>
              <li>Profile information: display name and chosen avatar.</li>
              <li>Couple pairing information: invite codes used to connect with your partner.</li>
              <li>Task content: titles, descriptions, due dates, priorities, notes, and categories you create.</li>
              <li>Comments and activity you add to tasks.</li>
              <li>Settings and preferences you configure within the App.</li>
            </ul>

            <h3>1.2 Information Collected Automatically</h3>
            <ul>
              <li>Device information: device type, operating system version, and unique device identifiers.</li>
              <li>Usage data: features used, screens viewed, and interactions within the App.</li>
              <li>Push notification tokens for delivering in-app notifications.</li>
              <li>Crash reports and error logs to improve App stability.</li>
            </ul>

            <h3>1.3 Information We Do Not Collect</h3>
            <ul>
              <li>We do not collect your precise GPS location.</li>
              <li>We do not access your contacts, camera, microphone, or photos unless explicitly required by a feature you choose to use.</li>
              <li>We do not collect financial or payment information.</li>
              <li>We do not collect biometric data.</li>
            </ul>
          </section>

          {/* 2 */}
          <section>
            <h2>2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
              <li>Provide, operate, and maintain the App and its features.</li>
              <li>Create and manage your account and couple pairing.</li>
              <li>Sync your tasks and data in real-time with your partner.</li>
              <li>Send push notifications you have opted into, including task reminders, nudges, and appreciations.</li>
              <li>Respond to your support requests and communications.</li>
              <li>Monitor and analyze usage to improve the App's functionality and user experience.</li>
              <li>Detect, prevent, and address technical issues, abuse, and security threats.</li>
              <li>Comply with legal obligations.</li>
            </ul>
          </section>

          {/* 3 */}
          <section>
            <h2>3. How We Share Your Information</h2>
            <p>We do not sell, rent, or trade your personal information. We share data only as follows:</p>
            <ul>
              <li><strong>With your partner:</strong> Task content, comments, and activity are shared with the partner you have explicitly paired with via an invite code.</li>
              <li><strong>With service providers:</strong> We use Google Firebase (Firestore, Authentication, Cloud Messaging, and Crashlytics) to store data, authenticate users, deliver notifications, and log errors. These providers act as data processors on our behalf and are contractually bound to protect your data.</li>
              <li><strong>For legal compliance:</strong> We may disclose information if required by law, court order, or governmental authority.</li>
              <li><strong>In connection with a business transfer:</strong> If we are involved in a merger, acquisition, or sale of assets, your data may be transferred. You will be notified via the App or email.</li>
            </ul>
          </section>

          {/* 4 */}
          <section>
            <h2>4. Data Storage and Security</h2>

            <h3>Storage</h3>
            <ul>
              <li>Your data is stored on Google Firebase servers. Firebase complies with industry-standard security certifications including ISO 27001 and SOC 2.</li>
              <li>Data is stored in Google Cloud data centers with encryption at rest and in transit using TLS.</li>
            </ul>

            <h3>Security Measures</h3>
            <ul>
              <li>All network communications are encrypted using HTTPS/TLS.</li>
              <li>Passwords are hashed and never stored in plain text.</li>
              <li>Access to your data is restricted to your account and your paired partner.</li>
              <li>We implement Firebase Security Rules to prevent unauthorised access.</li>
            </ul>

            <h3>Data Retention</h3>
            <ul>
              <li>Your data is retained as long as your account is active.</li>
              <li>If you delete your account, your personal data will be deleted within 30 days, except where retention is required by law.</li>
            </ul>
          </section>

          {/* 5 */}
          <section>
            <h2>5. Your Rights and Choices</h2>
            <p>You have the right to:</p>
            <ul>
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
              <li><strong>Deletion:</strong> Request deletion of your account and associated personal data.</li>
              <li><strong>Data portability:</strong> Request your data in a structured, commonly used format.</li>
              <li><strong>Opt-out of notifications:</strong> Disable push notifications at any time in your device settings or within the App's Settings screen.</li>
              <li><strong>Withdraw consent:</strong> Where processing is based on consent, you may withdraw it at any time.</li>
            </ul>

            <h3>How to exercise your rights</h3>
            <ul>
              <li>Contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We will respond within 30 days.</li>
              <li>You may also delete your account directly from within the App.</li>
            </ul>
          </section>

          {/* 6 */}
          <section>
            <h2>6. Children's Privacy</h2>
            <ul>
              <li>{APP_NAME} is not directed to children under the age of 13 (or 16 in the European Economic Area).</li>
              <li>We do not knowingly collect personal information from children under these ages.</li>
              <li>If we become aware that a child has provided us with personal data without parental consent, we will delete it promptly.</li>
              <li>If you believe your child has provided us with their information, please contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</li>
            </ul>
          </section>

          {/* 7 */}
          <section>
            <h2>7. Third-Party Services</h2>
            <p>The App uses the following third-party services:</p>
            <ul>
              <li><strong>Google Firebase</strong> — Authentication, database (Firestore), push notifications (FCM), and crash reporting (Crashlytics). See the <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Firebase Privacy Policy</a>.</li>
              <li>The App does not currently integrate third-party advertising networks.</li>
              <li>Any future third-party integrations will be disclosed through an update to this Privacy Policy.</li>
            </ul>
          </section>

          {/* 8 */}
          <section>
            <h2>8. International Data Transfers</h2>
            <ul>
              <li>Your data may be transferred to and stored on servers located outside your country of residence, including in the United States, where Google Firebase infrastructure is operated.</li>
              <li>By using the App, you consent to this transfer.</li>
              <li>We ensure appropriate safeguards are in place in accordance with applicable data protection laws.</li>
            </ul>
          </section>

          {/* 9 */}
          <section>
            <h2>9. California Privacy Rights (CCPA)</h2>
            <p>If you are a California resident, you have the right to:</p>
            <ul>
              <li>Know what personal information we collect and how it is used.</li>
              <li>Request deletion of your personal information.</li>
              <li>Opt out of the sale of your personal information. (We do not sell personal information.)</li>
              <li>Non-discrimination for exercising your CCPA rights.</li>
            </ul>
            <p>To exercise these rights, contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </section>

          {/* 10 */}
          <section>
            <h2>10. European Privacy Rights (GDPR)</h2>
            <p>If you are in the European Economic Area, our legal bases for processing your data are:</p>
            <ul>
              <li><strong>Contract performance:</strong> Processing necessary to provide the App's services.</li>
              <li><strong>Legitimate interests:</strong> Improving the App, security monitoring, and fraud prevention.</li>
              <li><strong>Consent:</strong> Push notifications and optional data collection features.</li>
            </ul>
            <p>You also have the right to lodge a complaint with your local supervisory authority.</p>
          </section>

          {/* 11 */}
          <section>
            <h2>11. Cookies</h2>
            <p>
              This website uses only essential cookies and Google Analytics
              cookies. We do not use advertising cookies. You can disable cookies
              in your browser settings, though this may affect site functionality.
            </p>
          </section>

          {/* 12 */}
          <section>
            <h2>12. Changes to This Privacy Policy</h2>
            <ul>
              <li>We may update this Privacy Policy from time to time.</li>
              <li>We will notify you of material changes by updating the "Last updated" date at the top of this page and, where appropriate, through a notice in the App.</li>
              <li>Your continued use of the App after changes are posted constitutes acceptance of the revised policy.</li>
            </ul>
          </section>

          {/* 13 */}
          <section>
            <h2>13. Contact Us</h2>
            <p>If you have any questions, concerns, or requests about this Privacy Policy, please contact us:</p>
            <ul>
              <li>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li>Website: Through the Privacy Policy page at coupletodo.com/privacy</li>
              <li>App: Through the Settings &gt; Privacy Policy screen within {APP_NAME}.</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
