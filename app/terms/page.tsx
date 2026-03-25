/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions — Couple Todo",
  description:
    "Terms and conditions for using the Together - Couple Todo app and website.",
  path: "/terms",
});

const APP_NAME = "Together - Couple Todo";
const CONTACT_EMAIL = "legal@coupletodo.com";
const LAST_UPDATED = "March 21, 2026";

export default function TermsPage() {
  return (
    <section className="pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-12">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-10">
          {/* Intro */}
          <p>
            Please read these Terms and Conditions ("Terms") carefully before
            using the {APP_NAME} mobile application ("App") and the website at
            coupletodo.com ("Website"), operated by {APP_NAME} ("we", "our", or
            "us"). By downloading, installing, or using the App or Website, you
            agree to be bound by these Terms. If you do not agree to these Terms,
            please do not use the App or Website.
          </p>

          {/* 1 */}
          <section>
            <h2>1. Acceptance of Terms</h2>
            <ul>
              <li>By creating an account or using any part of the App, you confirm that you are at least 13 years of age (or 16 in the EEA), have read and understood these Terms, and agree to be bound by them.</li>
              <li>We reserve the right to update these Terms at any time. Your continued use of the App after changes are posted constitutes acceptance of the revised Terms.</li>
              <li>We will notify you of material changes via the App or by email.</li>
            </ul>
          </section>

          {/* 2 */}
          <section>
            <h2>2. Account Registration</h2>
            <ul>
              <li>You must create an account to use the App. You agree to provide accurate, current, and complete information during registration.</li>
              <li>You are responsible for maintaining the confidentiality of your account credentials and for all activity that occurs under your account.</li>
              <li>You must notify us immediately at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you suspect unauthorised access to your account.</li>
              <li>We reserve the right to suspend or terminate accounts that violate these Terms.</li>
              <li>You may not create an account on behalf of another person without their explicit permission.</li>
            </ul>
          </section>

          {/* 3 */}
          <section>
            <h2>3. Couple Pairing Feature</h2>
            <ul>
              <li>The App allows you to pair with one other person ("partner") using an invite code.</li>
              <li>By pairing with a partner, you acknowledge and agree that your task data, comments, activity, and certain profile information will be shared with your partner.</li>
              <li>You are responsible for only pairing with individuals you trust and consent to share your data with.</li>
              <li>You may unpair from your partner at any time within the App. Unpairing will remove your connection but data already created during the pairing may be retained in accordance with our data retention policy.</li>
              <li>We are not responsible for any disputes between you and your partner arising from shared data or task content.</li>
            </ul>
          </section>

          {/* 4 */}
          <section>
            <h2>4. Acceptable Use</h2>
            <ul>
              <li>You agree to use the App only for lawful purposes and in accordance with these Terms.</li>
              <li>You must not use the App to: transmit any content that is unlawful, defamatory, abusive, threatening, harassing, or offensive; impersonate any person or entity; attempt to gain unauthorised access to any part of the App or its infrastructure; interfere with or disrupt the App's operation or servers; use automated tools, bots, or scrapers to access the App.</li>
              <li>We reserve the right to remove any content that violates these Terms and to suspend or terminate accounts responsible.</li>
            </ul>
          </section>

          {/* 5 */}
          <section>
            <h2>5. User-Generated Content</h2>
            <ul>
              <li>You retain ownership of any content you create within the App, including task titles, notes, and comments ("User Content").</li>
              <li>By using the App, you grant us a limited, non-exclusive, royalty-free licence to store, process, and display your User Content solely for the purpose of providing the App's services to you and your partner.</li>
              <li>You represent and warrant that you have the right to submit any User Content and that it does not infringe any third-party rights.</li>
              <li>We do not claim ownership of your User Content and will not use it for advertising or marketing purposes without your explicit consent.</li>
            </ul>
          </section>

          {/* 6 */}
          <section>
            <h2>6. Intellectual Property</h2>
            <ul>
              <li>The App and all its content, features, and functionality (including but not limited to software, design, text, graphics, logos, and icons) are owned by us and are protected by intellectual property laws.</li>
              <li>We grant you a limited, non-exclusive, non-transferable, revocable licence to use the App for your personal, non-commercial use.</li>
              <li>You may not copy, modify, distribute, sell, reverse-engineer, or create derivative works based on the App or its content without our prior written consent.</li>
              <li>{APP_NAME} and related logos are trademarks of {APP_NAME}. You may not use them without our prior written permission.</li>
            </ul>
          </section>

          {/* 7 */}
          <section>
            <h2>7. Privacy</h2>
            <ul>
              <li>Your use of the App is also governed by our <Link href="/privacy">Privacy Policy</Link>, which is incorporated into these Terms by reference.</li>
              <li>By using the App, you consent to the collection and use of your information as described in the Privacy Policy.</li>
              <li>Please review our <Link href="/privacy">Privacy Policy</Link> to understand our practices.</li>
            </ul>
          </section>

          {/* 8 */}
          <section>
            <h2>8. Push Notifications</h2>
            <ul>
              <li>The App may send push notifications for task reminders, partner nudges, appreciations, and comments.</li>
              <li>You can opt out of push notifications at any time in your device settings or within the App's Settings screen.</li>
              <li>Opting out of notifications may limit certain App functionality.</li>
            </ul>
          </section>

          {/* 9 */}
          <section>
            <h2>9. Third-Party Services</h2>
            <ul>
              <li>The App uses Google Firebase for backend infrastructure including authentication, database, notifications, and analytics.</li>
              <li>Your use of Firebase services is subject to Google's Terms of Service.</li>
              <li>We are not responsible for the availability, accuracy, or practices of third-party services.</li>
              <li>Links to third-party websites or services are provided for convenience only. We do not endorse and are not responsible for their content.</li>
            </ul>
          </section>

          {/* 10 */}
          <section>
            <h2>10. Disclaimer of Warranties</h2>
            <ul>
              <li>THE APP IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.</li>
              <li>TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</li>
              <li>We do not warrant that the App will be uninterrupted, error-free, or free of viruses or other harmful components.</li>
              <li>We do not warrant the accuracy, completeness, or usefulness of any information within the App.</li>
            </ul>
          </section>

          {/* 11 */}
          <section>
            <h2>11. Limitation of Liability</h2>
            <ul>
              <li>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF, OR INABILITY TO USE, THE APP.</li>
              <li>OUR TOTAL LIABILITY TO YOU FOR ANY CLAIM ARISING UNDER THESE TERMS SHALL NOT EXCEED THE AMOUNT YOU PAID US (IF ANY) IN THE 12 MONTHS PRECEDING THE CLAIM.</li>
              <li>Some jurisdictions do not allow the exclusion or limitation of certain damages, so the above limitations may not apply to you.</li>
            </ul>
          </section>

          {/* 12 */}
          <section>
            <h2>12. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless {APP_NAME} and its
              officers, directors, employees, and agents from and against any
              claims, liabilities, damages, losses, and expenses arising out of or
              in connection with: (a) your use of the App; (b) your User Content;
              (c) your violation of these Terms; or (d) your violation of any
              third-party rights.
            </p>
          </section>

          {/* 13 */}
          <section>
            <h2>13. Termination</h2>
            <ul>
              <li>You may stop using the App and delete your account at any time.</li>
              <li>We reserve the right to suspend or terminate your access to the App at our sole discretion, without notice, if you violate these Terms or engage in conduct harmful to other users or us.</li>
              <li>Upon termination, your right to use the App ceases immediately.</li>
              <li>Provisions of these Terms that by their nature should survive termination will remain in effect.</li>
            </ul>
          </section>

          {/* 14 */}
          <section>
            <h2>14. Governing Law and Dispute Resolution</h2>
            <ul>
              <li>These Terms shall be governed by and construed in accordance with the laws of the applicable jurisdiction, without regard to conflict of law provisions.</li>
              <li>Any dispute arising out of or relating to these Terms or the App shall first be attempted to be resolved through good-faith negotiation.</li>
              <li>If negotiation fails, disputes shall be submitted to binding arbitration in accordance with applicable arbitration rules.</li>
              <li>Notwithstanding the above, either party may seek injunctive or other equitable relief in a court of competent jurisdiction.</li>
              <li>If you are a consumer in the EU, you may also have the right to use the EU Online Dispute Resolution platform at <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">ec.europa.eu/consumers/odr</a>.</li>
            </ul>
          </section>

          {/* 15 */}
          <section>
            <h2>15. Changes to the App</h2>
            <ul>
              <li>We reserve the right to modify, suspend, or discontinue any part of the App at any time, with or without notice.</li>
              <li>We will not be liable to you or any third party for any modification, suspension, or discontinuation of the App.</li>
              <li>We may release updates to the App that change or add functionality. These updates may be required for continued use.</li>
            </ul>
          </section>

          {/* 16 */}
          <section>
            <h2>16. Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable or
              invalid under applicable law, that provision will be limited or
              eliminated to the minimum extent necessary, and the remaining
              provisions will remain in full force and effect.
            </p>
          </section>

          {/* 17 */}
          <section>
            <h2>17. Entire Agreement</h2>
            <ul>
              <li>These Terms, together with the <Link href="/privacy">Privacy Policy</Link>, constitute the entire agreement between you and {APP_NAME} with respect to the use of the App.</li>
              <li>These Terms supersede any prior agreements, understandings, or representations relating to the App.</li>
            </ul>
          </section>

          {/* 18 */}
          <section>
            <h2>18. Contact Us</h2>
            <p>If you have any questions about these Terms and Conditions, please contact us:</p>
            <ul>
              <li>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li>Website: Through the Terms &amp; Conditions page at coupletodo.com/terms</li>
              <li>App: Through the Settings &gt; Terms &amp; Conditions screen within {APP_NAME}.</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
