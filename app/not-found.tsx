import Link from "next/link";
import { FEATURES } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-24">
      <div className="max-w-xl mx-auto text-center">
        <div className="text-7xl mb-6">💔</div>
        <h1 className="text-4xl font-bold text-[#0F172A] dark:text-white mb-4">
          Page not found
        </h1>
        <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] mb-10">
          This page doesn't exist — but your shared to-do list can.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href="/"
            className="px-6 py-3 bg-[#F05A22] text-white rounded-xl font-semibold hover:bg-[#D94F1E] transition-colors"
          >
            Back to home
          </Link>
          <Link
            href="/blog"
            className="px-6 py-3 border border-[#F05A22] text-[#F05A22] rounded-xl font-semibold hover:bg-[#F05A22]/10 transition-colors"
          >
            Browse the blog
          </Link>
        </div>
        <div>
          <p className="text-sm text-[#64748B] dark:text-[#A1A1AA] mb-4">Or explore features:</p>
          <div className="flex flex-wrap justify-center gap-2">
            {FEATURES.map((f) => (
              <Link
                key={f.slug}
                href={`/features/${f.slug}`}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-[#121214] border border-[#E2E8F0] dark:border-[#222226] rounded-lg text-sm text-[#0F172A] dark:text-white hover:border-[#F05A22]/40 transition-colors"
              >
                <span>{f.icon}</span>
                <span>{f.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
