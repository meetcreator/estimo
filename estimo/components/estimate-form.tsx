"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import { Field, Input, Select, Textarea, Checkbox } from "@/components/ui/field";
import EstimateResults from "@/components/estimate-results";
import {
  CITY_TIERS,
  PROPERTY_TYPES,
  ROOMS,
  RENOVATION_TIERS,
  cityTierLabels,
  roomLabels,
  renovationTierLabels,
  EstimateRequest,
  EstimateResponse,
} from "@/lib/schema";

const STEPS = ["Property", "Scope", "Review"] as const;

const emptyForm: EstimateRequest = {
  cityTier: "tier1",
  propertyType: "apartment",
  sizeSqft: 1000,
  rooms: [],
  renovationTier: "mid",
  notes: "",
};

export default function EstimateForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<EstimateRequest>(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EstimateResponse | null>(null);

  function toggleRoom(room: EstimateRequest["rooms"][number]) {
    setForm((f) => ({
      ...f,
      rooms: f.rooms.includes(room)
        ? f.rooms.filter((r) => r !== room)
        : [...f.rooms, room],
    }));
  }

  function goNext() {
    if (step === 1 && form.rooms.length === 0) {
      setError("Pick at least one area you're renovating.");
      return;
    }
    setError(null);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function submit() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      const data: EstimateResponse = await res.json();
      setResult(data);
    } catch {
      setError("Something went wrong generating your estimate. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setForm(emptyForm);
    setResult(null);
    setStep(0);
  }

  if (result) {
    return <EstimateResults input={form} result={result} onReset={reset} />;
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <ol className="flex items-center gap-3 mb-10 text-sm">
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-3">
            <span
              className={`font-tabular text-xs border rounded-sm w-6 h-6 flex items-center justify-center ${
                i <= step ? "border-ink bg-ink text-paper" : "border-line text-ink-soft"
              }`}
            >
              {i + 1}
            </span>
            <span className={i === step ? "text-ink font-medium" : "text-ink-soft"}>
              {label}
            </span>
            {i < STEPS.length - 1 && <span className="w-8 h-px bg-line" />}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-semibold">Where&apos;s the work happening?</h1>
          <Field label="City tier" hint="This affects labor and material cost benchmarks.">
            <Select
              value={form.cityTier}
              onChange={(e) =>
                setForm((f) => ({ ...f, cityTier: e.target.value as EstimateRequest["cityTier"] }))
              }
            >
              {CITY_TIERS.map((t) => (
                <option key={t} value={t}>
                  {cityTierLabels[t]}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Property type">
            <Select
              value={form.propertyType}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  propertyType: e.target.value as EstimateRequest["propertyType"],
                }))
              }
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t[0].toUpperCase() + t.slice(1)}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Home size" hint="Total carpet area in square feet.">
            <Input
              type="number"
              min={150}
              max={20000}
              value={form.sizeSqft}
              onChange={(e) => setForm((f) => ({ ...f, sizeSqft: Number(e.target.value) }))}
            />
          </Field>
          <div className="flex justify-end pt-2">
            <Button onClick={goNext}>Continue</Button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-semibold">What are you renovating?</h1>
          <Field label="Areas">
            <div className="grid grid-cols-2 gap-3 bg-surface border border-line rounded-sm p-4">
              {ROOMS.map((room) => (
                <Checkbox
                  key={room}
                  label={roomLabels[room]}
                  checked={form.rooms.includes(room)}
                  onChange={() => toggleRoom(room)}
                />
              ))}
            </div>
          </Field>
          <Field label="Renovation tier">
            <Select
              value={form.renovationTier}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  renovationTier: e.target.value as EstimateRequest["renovationTier"],
                }))
              }
            >
              {RENOVATION_TIERS.map((t) => (
                <option key={t} value={t}>
                  {renovationTierLabels[t]}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Anything specific?" hint="Optional — e.g. modular kitchen, false ceiling.">
            <Textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            />
          </Field>
          {error && <p className="text-sm text-brick">{error}</p>}
          <div className="flex justify-between pt-2">
            <Button variant="ghost" onClick={() => setStep(0)}>
              Back
            </Button>
            <Button onClick={goNext}>Continue</Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h1 className="font-display text-2xl font-semibold">Review before you submit</h1>
          <dl className="border border-line rounded-sm divide-y divide-line bg-surface text-sm">
            {[
              ["City tier", cityTierLabels[form.cityTier], 0],
              ["Property type", form.propertyType, 0],
              ["Home size", `${form.sizeSqft} sq ft`, 0],
              ["Areas", form.rooms.map((r) => roomLabels[r]).join(", ") || "—", 1],
              ["Renovation tier", renovationTierLabels[form.renovationTier], 1],
            ].map(([label, value, jumpStep]) => (
              <button
                key={label as string}
                onClick={() => setStep(jumpStep as number)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-paper transition-colors"
              >
                <span className="text-ink-soft">{label}</span>
                <span className="text-ink font-medium">{value as string}</span>
              </button>
            ))}
          </dl>
          {error && <p className="text-sm text-brick">{error}</p>}
          <div className="flex justify-between pt-2">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={submit} disabled={loading}>
              {loading ? "Calculating…" : "Get my estimate"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
