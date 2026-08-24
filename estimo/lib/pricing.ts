import { EstimateRequest, EstimateResponse } from "./schema";

// All figures are illustrative, directional INR ranges assembled from typical
// 2026 Indian residential renovation pricing patterns — not a licensed quote engine.

const CITY_MULTIPLIER: Record<EstimateRequest["cityTier"], number> = {
  metro: 1.15,
  tier1: 1.0,
  tier2: 0.85,
  tier3: 0.72,
};

const SQFT_RATE: Record<EstimateRequest["renovationTier"], [number, number]> = {
  budget: [900, 1400],
  mid: [1500, 2500],
  premium: [2800, 4500],
};

const KITCHEN_PACKAGE: Record<EstimateRequest["renovationTier"], [number, number]> = {
  budget: [150000, 300000],
  mid: [350000, 650000],
  premium: [800000, 1500000],
};

const BATHROOM_PACKAGE: Record<EstimateRequest["renovationTier"], [number, number]> = {
  budget: [60000, 120000],
  mid: [130000, 250000],
  premium: [300000, 600000],
};

// Share of total home sqft a room type occupies, for sqft-rate civil work
const ROOM_SHARE: Partial<Record<"kitchen" | "bathroom" | "living" | "bedroom", number>> = {
  living: 0.25,
  bedroom: 0.18,
};

function round(n: number, step = 1000) {
  return Math.round(n / step) * step;
}

export function computeEstimate(input: EstimateRequest): EstimateResponse {
  const mult = CITY_MULTIPLIER[input.cityTier];
  const [rateMin, rateMax] = SQFT_RATE[input.renovationTier];
  const isFull = input.rooms.includes("full");
  const rooms: ("kitchen" | "bathroom" | "living" | "bedroom")[] = isFull
    ? ["kitchen", "bathroom", "living", "bedroom"]
    : input.rooms.filter((r): r is "kitchen" | "bathroom" | "living" | "bedroom" =>
        r !== "full"
      );

  const breakdown: EstimateResponse["breakdown"] = [];

  // Civil & general finishing — sqft-rate rooms
  const sqftRoomShare = isFull
    ? 1
    : rooms.reduce((sum, r) => sum + (ROOM_SHARE[r] ?? 0), 0);

  if (sqftRoomShare > 0) {
    const area = input.sizeSqft * sqftRoomShare;
    breakdown.push({
      category: "Civil work & general finishing",
      min: round(area * rateMin * mult),
      max: round(area * rateMax * mult),
    });
  }

  // Kitchen package
  if (rooms.includes("kitchen")) {
    const [kMin, kMax] = KITCHEN_PACKAGE[input.renovationTier];
    breakdown.push({
      category: "Kitchen (modular units, counters, fixtures)",
      min: round(kMin * mult),
      max: round(kMax * mult),
    });
  }

  // Bathroom package
  if (rooms.includes("bathroom")) {
    const [bMin, bMax] = BATHROOM_PACKAGE[input.renovationTier];
    breakdown.push({
      category: "Bathroom (waterproofing, tiling, fittings)",
      min: round(bMin * mult),
      max: round(bMax * mult),
    });
  }

  const subtotalMin = breakdown.reduce((s, b) => s + b.min, 0);
  const subtotalMax = breakdown.reduce((s, b) => s + b.max, 0);

  // Electrical & plumbing overlay
  breakdown.push({
    category: "Electrical & plumbing rework",
    min: round(subtotalMin * 0.1),
    max: round(subtotalMax * 0.14),
  });

  // Design & project management fee
  const feeRate = input.renovationTier === "budget" ? 0.05 : 0.09;
  breakdown.push({
    category: "Design & project management fee",
    min: round(subtotalMin * feeRate),
    max: round(subtotalMax * feeRate),
  });

  const totalMin = breakdown.reduce((s, b) => s + b.min, 0);
  const totalMax = breakdown.reduce((s, b) => s + b.max, 0);

  const professionals: EstimateResponse["professionals"] = [];
  if (rooms.includes("kitchen")) {
    professionals.push({
      role: "Modular kitchen vendor",
      reason: "Handles carcass, shutters, and countertop as one accountable package.",
    });
  }
  if (rooms.includes("bathroom")) {
    professionals.push({
      role: "Waterproofing & plumbing contractor",
      reason: "Bathroom leaks are the single most common post-renovation complaint.",
    });
  }
  professionals.push({
    role: input.renovationTier === "premium" ? "Interior designer" : "Site contractor / civil supervisor",
    reason:
      input.renovationTier === "premium"
        ? "Premium finishes need someone coordinating material sourcing and site execution together."
        : "Keeps civil, electrical, and finishing work sequenced under one point of contact.",
  });
  if (rooms.includes("living") || isFull) {
    professionals.push({
      role: "Electrician (licensed)",
      reason: "Rewiring and new points should be signed off separately from the main contractor.",
    });
  }

  const redFlags: string[] = [
    "A quote with no room-by-room breakup — ask for line items, not one lump figure.",
    "Full payment requested upfront. Standard practice is staged payments tied to milestones.",
  ];
  if (rooms.includes("kitchen") || rooms.includes("bathroom")) {
    redFlags.push(
      "No written warranty on waterproofing or modular fittings — get this in writing before work starts."
    );
  }
  if (input.cityTier === "tier2" || input.cityTier === "tier3") {
    redFlags.push(
      "Material brand substitutions mid-project — confirm brand names in the contract, not just categories."
    );
  }
  redFlags.push(
    "Verbal timeline with no penalty clause for delays — renovation overruns are the norm, not the exception."
  );

  return {
    totalCostRange: { min: totalMin, max: totalMax },
    breakdown,
    professionals,
    redFlags,
  };
}
