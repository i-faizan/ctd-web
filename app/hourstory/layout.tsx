import Link from "next/link";

export default function HourStoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <header className="border-b border-slate-200 dark:border-slate-800 py-5 px-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <span className="text-xl" aria-hidden="true">
            ⏳
          </span>
          <Link
            href="/hourstory/privacy"
            className="font-semibold text-slate-900 dark:text-white"
          >
            HourStory
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 px-4 text-center text-sm text-slate-500 dark:text-slate-400">
        <nav className="flex justify-center gap-6 mb-3">
          <Link
            href="/hourstory/support"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Support
          </Link>
          <Link
            href="/hourstory/privacy"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Privacy
          </Link>
          <Link
            href="/hourstory/terms"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Terms
          </Link>
        </nav>
        © {new Date().getFullYear()} HourStory. All rights reserved.
      </footer>
    </div>
  );
}
