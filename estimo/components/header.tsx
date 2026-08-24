import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-line bg-paper sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">
          Estimo
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/about" className="text-ink-soft hover:text-ink transition-colors">
            How it works
          </Link>
          <Link
            href="/estimate"
            className="bg-ink text-paper px-4 py-2 rounded-sm hover:bg-accent transition-colors"
          >
            Try the estimator
          </Link>
        </nav>
      </div>
    </header>
  );
}
