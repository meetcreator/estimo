import Button from "@/components/ui/button";
import { EstimateRequest, EstimateResponse, cityTierLabels, roomLabels } from "@/lib/schema";

function formatINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

export default function EstimateResults({
  input,
  result,
  onReset,
}: {
  input: EstimateRequest;
  result: EstimateResponse;
  onReset: () => void;
}) {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="relative border border-line bg-surface rounded-sm overflow-hidden">
        {/* perforated edge */}
        <div
          className="h-3 w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--color-paper) 3px, transparent 3.5px)",
            backgroundSize: "16px 16px",
            backgroundPosition: "0 -6px",
          }}
        />

        <div
          className="absolute top-6 right-6 border-2 border-accent text-accent text-xs font-semibold tracking-widest px-3 py-1 rotate-[-9deg] opacity-70 select-none"
          aria-hidden
        >
          ESTIMATE
        </div>

        <div className="px-6 pt-6 pb-8">
          <div className="flex items-baseline justify-between text-xs text-ink-soft font-tabular">
            <span>SITE ESTIMATE SLIP</span>
            <span>{today}</span>
          </div>

          <div className="mt-6">
            <p className="text-sm text-ink-soft">
              {input.propertyType[0].toUpperCase() + input.propertyType.slice(1)} ·{" "}
              {input.sizeSqft} sq ft · {cityTierLabels[input.cityTier]}
            </p>
            <p className="font-display text-4xl font-semibold mt-2 font-tabular">
              {formatINR(result.totalCostRange.min)} – {formatINR(result.totalCostRange.max)}
            </p>
            <p className="text-xs text-ink-soft mt-1">Estimated total, all-inclusive</p>
          </div>

          <div className="mt-8 border-t border-dashed border-line pt-4">
            <p className="text-xs font-medium text-ink-soft mb-3 tracking-wide uppercase">
              Cost breakdown
            </p>
            <ul className="divide-y divide-line text-sm">
              {result.breakdown.map((item) => (
                <li key={item.category} className="flex items-center justify-between py-2.5">
                  <span className="text-ink pr-4">{item.category}</span>
                  <span className="font-tabular text-ink-soft whitespace-nowrap">
                    {formatINR(item.min)} – {formatINR(item.max)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-dashed border-line pt-4">
            <p className="text-xs font-medium text-ink-soft mb-3 tracking-wide uppercase">
              Who to hire
            </p>
            <ul className="space-y-3">
              {result.professionals.map((p) => (
                <li key={p.role} className="text-sm">
                  <span className="font-medium text-ink">{p.role}</span>
                  <span className="text-ink-soft"> — {p.reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-l-2 border-brick pl-4">
            <p className="text-xs font-medium text-brick mb-3 tracking-wide uppercase">
              Red flags to watch for
            </p>
            <ul className="space-y-2">
              {result.redFlags.map((flag) => (
                <li key={flag} className="text-sm text-ink-soft leading-relaxed">
                  {flag}
                </li>
              ))}
            </ul>
          </div>

          {input.rooms.length > 0 && (
            <p className="mt-8 text-xs text-ink-soft">
              Scope covered: {input.rooms.map((r) => roomLabels[r]).join(", ")}
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-center mt-8">
        <Button variant="secondary" onClick={onReset}>
          Start over
        </Button>
      </div>
    </div>
  );
}
