import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { StoreBadges } from "@/components/store-badges";
import { FEATURES } from "@/lib/constants";
import { breadcrumbSchema, howToSchema, softwareApplicationSchema } from "@/lib/schema";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = buildMetadata({
  title: "Download Couple Todo — Free for iOS & Android",
  description:
    "Download Couple Todo free on iOS and Android. Share tasks, grocery lists, and chores with your partner. No ads, no subscription, free forever.",
  path: "/download",
});

const SETUP_STEPS = [
  {
    step: "01",
    title: "Download the app",
    desc: "Free on the App Store and Google Play. No account needed to browse.",
    accent: "var(--ember)",
  },
  {
    step: "02",
    title: "Create your account",
    desc: "Sign up with email, Apple, or Google. Takes exactly 30 seconds.",
    accent: "var(--rose)",
  },
  {
    step: "03",
    title: "Invite your partner",
    desc: "Share a simple invite code. They join in one tap. You're paired.",
    accent: "var(--violet)",
  },
] as const;

export default function DownloadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Download", url: "/download" },
            ]),
            softwareApplicationSchema(),
            howToSchema(),
          ]),
        }}
      />

      <PageHero
        eyebrow="Get the app"
        title={
          <>
            Tonight&apos;s a good night
            <br />
            to <em className="underline-swash italic text-ember">get organized.</em>
          </>
        }
        lede="The shared to-do list built for two. Free forever, no ads, on iOS and Android."
      >
        <div className="flex flex-col items-center gap-7">
          <StoreBadges size="lg" className="justify-center" />
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {["Free forever", "No ads", "No credit card", "Private by design"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-semibold text-faint">
                <svg aria-hidden className="h-4 w-4 text-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      {/* Setup steps */}
      <section aria-labelledby="setup-heading" className="border-t border-line bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <h2 id="setup-heading" className="font-display text-display font-semibold text-ink">
              Paired in three steps.
            </h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-8">
            {SETUP_STEPS.map((s) => (
              <StaggerItem key={s.step}>
                <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-paper p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop lg:p-10">
                  <p
                    aria-hidden
                    className="pointer-events-none absolute -right-3 -top-7 font-display text-[7rem] font-semibold italic leading-none opacity-[0.08] transition-opacity duration-500 group-hover:opacity-[0.16]"
                    style={{ color: s.accent }}
                  >
                    {s.step}
                  </p>
                  <p aria-hidden className="font-display text-sm italic" style={{ color: s.accent }}>
                    Step {s.step}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-4 font-medium leading-relaxed text-soft">{s.desc}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Everything included */}
      <section aria-labelledby="included-heading" className="py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <h2 id="included-heading" className="font-display text-display font-semibold text-ink">
              Everything included.
            </h2>
            <p className="mt-5 text-lede font-medium text-soft">
              No premium tiers. No locked features. You both get all of it.
            </p>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {FEATURES.map((f) => (
              <StaggerItem key={f.slug}>
                <div className="flex items-center gap-4 rounded-3xl border border-line bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl"
                    style={{ backgroundColor: `${f.color}1a` }}
                  >
                    {f.icon}
                  </span>
                  <h3 className="font-bold text-ink">{f.title}</h3>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="mt-16 flex flex-col items-center gap-5">
            <StoreBadges size="lg" className="justify-center" />
            <p className="text-sm font-semibold text-faint">iOS &amp; Android · 30-second setup · No credit card</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
