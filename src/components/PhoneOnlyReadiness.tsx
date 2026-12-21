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
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-950 p-6 text-white shadow-[0_30px_70px_-15px_rgba(15,23,42,0.35)] sm:p-10 lg:p-12">
        {/* Ambient Modern Glow */}
        <div
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-blue-600/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300">
              Phone-Only Rapid Triage • Zero Lead Forms
            </span>
            <h2 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
              {contextTitle}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Glass Card 1: When Professional Help Is Needed */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  When Professional Help Is Needed
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Surface bleach rarely eliminates mold roots embedded inside porous drywall, wood
                studs, or concrete block — and scrubbing dry colonies can aerosolize thousands of
                spores across your HVAC system. Call immediately if you notice:
              </p>
              <ul className="mt-5 space-y-3">
                {warningSigns.map((sign, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Glass Card 2: What To Have Ready */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30">
                    <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    What To Have Ready When You Call
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Because we operate strictly by phone for fastest local response, having these five
                  details handy helps our {cityLabel} dispatcher give accurate containment and
                  scheduling guidance in minutes:
                </p>
                <ol className="mt-5 space-y-3">
                  {callerChecklist.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 flex flex-col items-start gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-sky-200">
                  Ready for immediate local triage? Tap below to call.
                </p>
                <CallNowButton size="md" showPulse />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
