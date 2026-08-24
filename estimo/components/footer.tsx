import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between text-sm text-ink-soft">
        <span className="font-display font-semibold text-ink">Estimo</span>
        <div className="flex items-center gap-6">
          <Link href="/about" className="hover:text-ink transition-colors">
            About
          </Link>
          <span>Estimates are directional, not quotes.</span>
        </div>
      </div>
    </footer>
  );
}
