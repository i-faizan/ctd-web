import Link from "next/link";
import { FEATURES } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 py-24">
      <div className="mx-auto max-w-xl text-center">
        <p aria-hidden className="mb-6 font-display text-8xl italic text-ember/25">
          404
        </p>
        <h1 className="mb-4 font-display text-title font-semibold text-ink">
          This page wandered off.
        </h1>
        <p className="mb-10 text-lede font-medium text-soft">
          It happens to the best of us — but your shared to-do list never loses track.
        </p>
        <div className="mb-16 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full bg-ember px-7 font-bold text-white shadow-[0_8px_24px_-8px_var(--ember)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ember-deep"
          >
            Back to home
          </Link>
          <Link
            href="/blog"
            className="inline-flex h-12 items-center justify-center rounded-full border border-line-strong bg-card px-7 font-bold text-ink shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-pop"
          >
            Browse the blog
          </Link>
        </div>
        <p className="mb-4 text-sm font-semibold text-faint">Or explore features:</p>
        <ul className="flex flex-wrap justify-center gap-2">
          {FEATURES.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/features/${f.slug}`}
                className="flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-ember/40 hover:text-ember"
              >
                <span aria-hidden>{f.icon}</span>
                {f.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
