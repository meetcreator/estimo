export default function About() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-semibold mb-6">How this works</h1>
      <div className="space-y-5 text-ink-soft leading-relaxed">
        <p>
          Estimo turns four inputs — your city, home size, the areas you&apos;re
          renovating, and your finish level — into a directional cost range, using
          benchmark rates assembled from typical Indian residential renovation pricing
          patterns: per-square-foot civil work rates, fixture packages for kitchens and
          bathrooms, and standard overlays for electrical work and project management fees.
        </p>
        <p>
          City tier adjusts the whole estimate up or down, since labor and material costs
          in a metro run meaningfully higher than in a smaller town for the same scope of
          work.
        </p>
        <p>
          The professionals and red flags sections aren&apos;t generic advice — they change
          based on what you actually select, so a kitchen-only renovation surfaces
          different guidance than a full home remodel.
        </p>
        <p className="text-ink font-medium">
          One honest disclaimer: this is a reference point, not a quote. Real quotes
          depend on your specific site, material choices, and the vendor you pick. Use
          this to walk into that conversation with a number in your head — not to skip it.
        </p>
      </div>
    </div>
  );
}
