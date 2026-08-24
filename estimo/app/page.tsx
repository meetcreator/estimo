import Link from "next/link";
import Button from "@/components/ui/button";
import { Ruler, HardHat, ClipboardList } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero */}
      <section className="grid md:grid-cols-2 gap-12 items-center py-20">
        <div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold leading-[1.1]">
            Know what your renovation will cost — before you call a contractor.
          </h1>
          <p className="mt-5 text-ink-soft text-lg leading-relaxed">
            Indian renovation quotes swing wildly by city, vendor, and how convincing the
            salesman is. Estimo gives you a real reference point — an itemized cost range,
            who you actually need to hire, and what to watch out for — in under a minute.
          </p>
          <div className="mt-8">
            <Link href="/estimate">
              <Button className="text-base px-6 py-3">Try the estimator</Button>
            </Link>
          </div>
        </div>

        <div className="border border-line bg-surface rounded-sm p-6 font-tabular text-sm">
          <p className="text-xs text-ink-soft uppercase tracking-wide">Sample slip</p>
          <p className="font-display text-2xl font-semibold mt-2">₹4,80,000 – ₹8,20,000</p>
          <ul className="mt-4 divide-y divide-line">
            <li className="flex justify-between py-2">
              <span className="font-body text-ink-soft">Civil work</span>
              <span>₹1,80,000 – ₹3,10,000</span>
            </li>
            <li className="flex justify-between py-2">
              <span className="font-body text-ink-soft">Kitchen</span>
              <span>₹2,20,000 – ₹3,80,000</span>
            </li>
            <li className="flex justify-between py-2">
              <span className="font-body text-ink-soft">Electrical & plumbing</span>
              <span>₹40,000 – ₹58,000</span>
            </li>
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 border-t border-line">
        <h2 className="font-display text-2xl font-semibold mb-10">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Ruler,
              title: "Describe your renovation",
              body: "City, home size, which rooms, and the finish level you're after.",
            },
            {
              icon: ClipboardList,
              title: "Get an itemized cost range",
              body: "Broken down by civil work, kitchen, bathroom, electrical, and fees.",
            },
            {
              icon: HardHat,
              title: "See who to hire, and what to avoid",
              body: "The right professional types for your scope, plus common red flags.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title}>
              <Icon size={20} strokeWidth={1.5} className="text-accent" />
              <h3 className="font-display font-semibold text-lg mt-3">{title}</h3>
              <p className="text-ink-soft text-sm mt-2 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="py-16 border-t border-line max-w-2xl">
        <h2 className="font-display text-2xl font-semibold mb-4">Why this exists</h2>
        <p className="text-ink-soft leading-relaxed">
          Ask three contractors for a quote on the same kitchen and you&apos;ll get three
          wildly different numbers, with no way to tell if any of them are fair. Estimo
          isn&apos;t a replacement for a real quote — it&apos;s the reference point you
          should have walking into that conversation.
        </p>
      </section>
    </div>
  );
}
