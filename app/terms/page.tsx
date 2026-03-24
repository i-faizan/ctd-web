import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service — Couple Todo",
  description: "Terms of service for using the Couple Todo app and website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-[#0F172A] dark:text-white mb-4">
          Terms of Service
        </h1>
        <p className="text-sm text-[#64748B] dark:text-[#A1A1AA] mb-12">
          Last updated: March 24, 2026
        </p>

        <div className="prose max-w-none space-y-8">
          <section>
            <h2>Acceptance of terms</h2>
            <p>
              By downloading, installing, or using Couple Todo ("the Service"), you agree
              to be bound by these Terms of Service. If you do not agree, do not use the Service.
            </p>
          </section>

          <section>
            <h2>Description of service</h2>
            <p>
              Couple Todo is a shared task management application designed for couples.
              The Service allows two paired users to share tasks, lists, grocery items,
              and other content in a private, shared space.
            </p>
          </section>

          <section>
            <h2>Eligibility</h2>
            <p>
              You must be at least 16 years old to use Couple Todo. By using the Service,
              you confirm that you meet this requirement.
            </p>
          </section>

          <section>
            <h2>Account responsibility</h2>
            <p>
              You are responsible for maintaining the security of your account credentials.
              You are responsible for all activity that occurs under your account. Notify
              us immediately of any unauthorized use.
            </p>
          </section>

          <section>
            <h2>Acceptable use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Service for any unlawful purpose</li>
              <li>Harass, abuse, or harm another person through the Service</li>
              <li>Attempt to access other users' accounts or data</li>
              <li>Reverse engineer or attempt to extract source code</li>
              <li>Use automated means to access the Service without permission</li>
              <li>Post content that is illegal, harmful, or violates others' rights</li>
            </ul>
          </section>

          <section>
            <h2>Content ownership</h2>
            <p>
              You retain ownership of all content you create in Couple Todo. By using
              the Service, you grant us a limited license to store, process, and display
              your content solely to operate the Service for you and your partner.
            </p>
            <p>
              We do not claim ownership of your content and do not access it except as
              necessary to provide the Service or comply with legal requirements.
            </p>
          </section>

          <section>
            <h2>Service availability</h2>
            <p>
              We aim to maintain high availability but do not guarantee uninterrupted
              access. We may perform maintenance, updates, or suspend the Service for
              any reason. We are not liable for any downtime or data loss.
            </p>
          </section>

          <section>
            <h2>Free service</h2>
            <p>
              Couple Todo is currently provided free of charge. We reserve the right
              to introduce paid features in the future. Any changes to pricing will
              be communicated with reasonable advance notice. Free features will
              remain free.
            </p>
          </section>

          <section>
            <h2>Termination</h2>
            <p>
              You may delete your account at any time. We may suspend or terminate
              accounts that violate these terms. Upon termination, your data will be
              deleted in accordance with our Privacy Policy.
            </p>
          </section>

          <section>
            <h2>Disclaimers</h2>
            <p>
              The Service is provided "as is" without warranties of any kind. We make
              no warranty that the Service will be error-free, uninterrupted, or free
              of harmful components.
            </p>
          </section>

          <section>
            <h2>Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, we are not liable for any
              indirect, incidental, special, or consequential damages arising from
              your use of the Service.
            </p>
          </section>

          <section>
            <h2>Changes to terms</h2>
            <p>
              We may update these Terms at any time. Continued use of the Service
              after changes constitutes acceptance. We will notify users of material
              changes via the app or email.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              Questions about these Terms? Email us at{" "}
              <a href="mailto:hello@coupletodo.com">hello@coupletodo.com</a>.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
