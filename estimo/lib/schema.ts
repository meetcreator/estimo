import { z } from "zod";

export const CITY_TIERS = ["metro", "tier1", "tier2", "tier3"] as const;
export const PROPERTY_TYPES = ["apartment", "house", "villa"] as const;
export const ROOMS = ["kitchen", "bathroom", "living", "bedroom", "full"] as const;
export const RENOVATION_TIERS = ["budget", "mid", "premium"] as const;

export const cityTierLabels: Record<(typeof CITY_TIERS)[number], string> = {
  metro: "Metro (Mumbai, Delhi NCR, Bengaluru)",
  tier1: "Tier 1 (Pune, Ahmedabad, Hyderabad, Chennai)",
  tier2: "Tier 2 (Vadodara, Nagpur, Coimbatore, Indore)",
  tier3: "Tier 3 / town",
};

export const roomLabels: Record<(typeof ROOMS)[number], string> = {
  kitchen: "Kitchen",
  bathroom: "Bathroom",
  living: "Living room",
  bedroom: "Bedroom",
  full: "Full home",
};

export const renovationTierLabels: Record<(typeof RENOVATION_TIERS)[number], string> = {
  budget: "Budget — functional, standard materials",
  mid: "Mid-range — branded fittings, modular units",
  premium: "Premium — designer finishes, imported materials",
};

export const estimateRequestSchema = z.object({
  cityTier: z.enum(CITY_TIERS),
  propertyType: z.enum(PROPERTY_TYPES),
  sizeSqft: z.number().min(150).max(20000),
  rooms: z.array(z.enum(ROOMS)).min(1),
  renovationTier: z.enum(RENOVATION_TIERS),
  notes: z.string().max(500).optional(),
});

export type EstimateRequest = z.infer<typeof estimateRequestSchema>;

export const estimateResponseSchema = z.object({
  totalCostRange: z.object({ min: z.number(), max: z.number() }),
  breakdown: z.array(
    z.object({
      category: z.string(),
      min: z.number(),
      max: z.number(),
    })
  ),
  professionals: z.array(
    z.object({
      role: z.string(),
      reason: z.string(),
    })
  ),
  redFlags: z.array(z.string()),
});

export type EstimateResponse = z.infer<typeof estimateResponseSchema>;
