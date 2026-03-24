import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy — Couple Todo",
  description: "Privacy policy for Couple Todo app and website. Learn how we collect, use, and protect your data.",
  path: "/privacy",
  noIndex: false,
});

export default function PrivacyPage() {
  return (
    <section className="pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-[#0F172A] dark:text-white mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#64748B] dark:text-[#A1A1AA] mb-12">
          Last updated: March 24, 2026
        </p>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2>Overview</h2>
            <p>
              Couple Todo ("we", "us", "our") is committed to protecting your privacy.
              This policy explains what data we collect, how we use it, and your rights
              regarding that data. We built Couple Todo to be a private space for two
              people — privacy is a core design principle, not an afterthought.
            </p>
          </section>

          <section>
            <h2>Data we collect</h2>
            <h3>Account data</h3>
            <p>When you create an account, we collect:</p>
            <ul>
              <li>Email address</li>
              <li>Display name</li>
              <li>Profile avatar (optional)</li>
              <li>Authentication tokens (via Firebase Auth)</li>
            </ul>
            <h3>App usage data</h3>
            <p>We store the content you create in the app, including:</p>
            <ul>
              <li>Tasks, lists, and notes you create</li>
              <li>Couple pairing information (your couple ID)</li>
              <li>Chat messages between you and your partner</li>
              <li>Notification preferences</li>
              <li>App settings (theme, font size)</li>
            </ul>
            <h3>Analytics data</h3>
            <p>
              We use Google Analytics on this website to understand traffic patterns.
              The app uses Firebase Analytics to understand feature usage. This data
              is aggregated and anonymous. It does not include personal identifiers
              or task content.
            </p>
            <h3>Device data</h3>
            <p>
              Firebase Cloud Messaging requires a device token to deliver push
              notifications. This token is stored securely and used only to send
              notifications you have opted into.
            </p>
          </section>

          <section>
            <h2>How we use your data</h2>
            <ul>
              <li>To provide and operate the Couple Todo service</li>
              <li>To sync your data in real time with your partner</li>
              <li>To send push notifications you have enabled</li>
              <li>To improve the app based on aggregated usage patterns</li>
              <li>To respond to support requests</li>
            </ul>
            <p>
              We do not sell your data. We do not share your data with third parties
              except as required to operate the service (Firebase/Google Cloud Platform).
            </p>
          </section>

          <section>
            <h2>Data storage and security</h2>
            <p>
              Your data is stored in Google Firebase (Firestore) with security rules
              that ensure only you and your partner can access your couple's data.
              Firebase is GDPR-compliant and SOC 2 certified. Data is encrypted in
              transit (TLS) and at rest.
            </p>
          </section>

          <section>
            <h2>Data retention</h2>
            <p>
              We retain your data for as long as your account is active. You can
              request deletion of your account and all associated data at any time
              by contacting us at the email below. We will process deletion requests
              within 30 days.
            </p>
          </section>

          <section>
            <h2>Your rights (GDPR / CCPA)</h2>
            <p>Depending on your location, you have the right to:</p>
            <ul>
              <li><strong>Access</strong> — request a copy of data we hold about you</li>
              <li><strong>Correction</strong> — update inaccurate personal data</li>
              <li><strong>Deletion</strong> — request removal of your data</li>
              <li><strong>Portability</strong> — receive your data in a portable format</li>
              <li><strong>Objection</strong> — object to certain processing activities</li>
            </ul>
            <p>To exercise any of these rights, email us at privacy@coupletodo.com</p>
          </section>

          <section>
            <h2>Cookies</h2>
            <p>
              This website uses only essential cookies and Google Analytics cookies.
              We do not use advertising cookies. You can disable cookies in your
              browser settings, though this may affect site functionality.
            </p>
          </section>

          <section>
            <h2>Children's privacy</h2>
            <p>
              Couple Todo is designed for adults in committed relationships. We do not
              knowingly collect data from anyone under the age of 16. If you believe
              a minor has created an account, contact us immediately.
            </p>
          </section>

          <section>
            <h2>Changes to this policy</h2>
            <p>
              We may update this policy from time to time. We will notify users of
              significant changes via the app or email. Continued use of the service
              after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              For privacy questions or data requests, contact us at{" "}
              <a href="mailto:privacy@coupletodo.com">privacy@coupletodo.com</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
