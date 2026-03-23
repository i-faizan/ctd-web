import Link from "next/link";
import { FEATURES } from "@/lib/constants";

export default function FeaturesGrid() {
  return (
    <section className="bg-[#F9F6F7] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F05A22]">
            Everything you need
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Built for real couple life
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Every feature was designed around the moments that actually matter
            in a relationship.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.slug} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Feature = (typeof FEATURES)[number];

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div className="group flex flex-col gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md">
      {/* Icon circle */}
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl shadow-sm"
        style={{ backgroundColor: `${feature.color}18` }}
        aria-hidden="true"
      >
        {feature.icon}
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col gap-2">
        <h3 className="text-base font-bold text-slate-900">{feature.title}</h3>
        <p className="flex-1 text-sm leading-relaxed text-slate-500">
          {feature.description}
        </p>
      </div>

      {/* Learn more link */}
      <Link
        href={`/features/${feature.slug}`}
        className="inline-flex items-center gap-1 text-sm font-semibold text-[#F05A22] transition-colors hover:text-[#D94F1E]"
        aria-label={`Learn more about ${feature.title}`}
      >
        Learn more
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </div>
  );
}
