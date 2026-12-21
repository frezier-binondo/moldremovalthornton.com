import React from "react";
import { AlertTriangle, ClipboardCheck, CheckCircle2 } from "lucide-react";
import { CallNowButton } from "./CallNowButton";
import { AnimatedSection } from "./AnimatedSection";

interface PhoneOnlyReadinessProps {
  contextTitle?: string;
  cityLabel?: string;
}

export function PhoneOnlyReadiness({
  contextTitle = "When to Call a Mold Specialist & What to Have Ready",
  cityLabel = "Thornton, CO",
}: PhoneOnlyReadinessProps) {
  const warningSigns = [
    "Visible mold patches larger than 10 square feet (roughly 3 ft by 3 ft) on drywall, framing, or subflooring.",
    "Persistent musty, earthy, or damp cellar odors that return even after surface cleaning or running fans.",
    "Recent plumbing leaks, basement snowmelt seepage, roof ice dams, or water heater failures within the past 24–72 hours.",
    "Dark spotting near HVAC returns, bathroom ceilings, attic sheathing, or crawl space floor joists.",
    "Household members experiencing worsening indoor sinus irritation, coughing, or headaches that ease outdoors.",
  ];

  const callerChecklist = [
    "Where the problem is located (basement, attic, bathroom, crawl space, kitchen, or commercial suite).",
    "Whether the moisture source is still active (dripping pipe, wet concrete, roof leak) or already repaired.",
    "Approximate size of the stained or damp area and how long you have noticed discoloration or musty odors.",
    "Your neighborhood or cross streets in " +
      cityLabel +
      " and whether infants, seniors, or pets occupy the home.",
    "Whether you plan to involve homeowner or commercial property insurance for documentation.",
  ];

  return (
    <AnimatedSection className="my-16">
      <div className="overflow-hidden rounded-3xl border-2 border-ink-950 shadow-[10px_10px_0px_#162036]">
        {/* Blueprint Ledger Header */}
        <div className="border-b-2 border-ink-950 bg-amber-300 px-6 py-5 sm:px-10">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-ink-950">
            Phone-Only Dispatch Blueprint • Zero Forms, Immediate Specialist Guidance
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink-950 sm:text-3xl">
            {contextTitle}
          </h2>
        </div>

        {/* Two-Tone Asymmetric Split Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Dark Midnight Indigo Warning Side */}
          <div className="bg-ink-950 p-7 text-alabaster sm:p-9 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-amber-400/50 bg-ink-800 text-amber-400">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-alabaster">
                When Professional Help Is Needed
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Surface bleach rarely eliminates mold roots embedded inside porous drywall, wood
              studs, or concrete block — and scrubbing dry colonies can aerosolize thousands of
              spores across your HVAC system. Call immediately if you notice:
            </p>
            <ul className="mt-5 space-y-3.5">
              {warningSigns.map((sign, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Warm Alabaster Paper Caller Checklist Side */}
          <div className="bg-white p-7 sm:p-9 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-ink-950 bg-sand-100 text-ink-950">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-ink-950">
                What To Have Ready When You Call
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-700">
              Because we operate strictly by phone for fastest local response, having these five
              details handy helps our {cityLabel} dispatcher give accurate containment and
              scheduling guidance in minutes:
            </p>
            <ol className="mt-5 space-y-3.5">
              {callerChecklist.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink-900">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-ink-950 bg-amber-300 font-mono text-[11px] font-bold text-ink-950">
                    0{i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col items-start gap-4 border-t-2 border-ink-950/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs font-semibold text-ink-800">
                Ready for live Thornton triage?
              </p>
              <CallNowButton size="md" showPulse />
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
