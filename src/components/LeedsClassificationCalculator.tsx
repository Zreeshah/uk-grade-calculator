"use client";

import { useState } from "react";
import { calculateLeedsClassification } from "@/lib/leeds-classification.mjs";

export default function LeedsClassificationCalculator() {
 const [yearTwo, setYearTwo] = useState("");
 const [yearThree, setYearThree] = useState("");
 const [eligible, setEligible] = useState(false);
 const complete = yearTwo !== "" && yearThree !== "";
 const result = complete ? calculateLeedsClassification(Number(yearTwo), Number(yearThree)) : null;

 return (
  <section className="card mt-8" aria-labelledby="year-weighting-heading">
   <h2 id="year-weighting-heading" className="text-xl font-bold text-slate-900">
    Combine Year 2 and Year 3 averages
   </h2>
   <p className="mt-1 text-sm text-slate-600">
    Use your credit-weighted year averages. This tool uses Leeds&apos; exact 1:2 weighting for standard bachelor&apos;s degrees with classified honours, rounds the result to one decimal, then applies the 0.5 rule.
   </p>
   <p className="mt-2 text-sm text-slate-600">
    It does not check passed credits or final-project eligibility, or cover integrated master&apos;s degrees and programmes with different weighting.
   </p>

   <div className="mt-6 grid gap-4 sm:grid-cols-2">
    <label className="block">
     <span className="mb-1.5 block text-sm font-medium text-slate-700">Level 5 average (%)</span>
     <input className="input-field" inputMode="decimal" min="0" max="100" step="any" type="number" placeholder="e.g. 73.5" value={yearTwo} onChange={(event) => setYearTwo(event.target.value)} />
    </label>
    <label className="block">
     <span className="mb-1.5 block text-sm font-medium text-slate-700">Level 6 average (%)</span>
     <input className="input-field" inputMode="decimal" min="0" max="100" step="any" type="number" placeholder="e.g. 67.5" value={yearThree} onChange={(event) => setYearThree(event.target.value)} />
    </label>
   </div>

   <label className="mt-4 flex items-start gap-2 text-sm text-slate-700">
    <input className="mt-0.5" type="checkbox" checked={eligible} onChange={(event) => setEligible(event.target.checked)} />
    <span>
     My programme follows Leeds&apos; current standard 1:2 rule. I started in 2022/23 or later and began my final year in 2024/25 or later.
    </span>
   </label>
   {complete && !result && <p role="alert" className="mt-4 text-sm text-red-700">Enter averages from 0 to 100.</p>}

   {result && (
    <div aria-live="polite" className="mt-6 rounded-xl border border-indigo-100 bg-indigo-50 p-5">
     <p className="text-sm text-slate-600">Provisional overall average under the 1:2 rule</p>
     <p className="mt-1 text-3xl font-bold text-slate-900">{result.average.toFixed(1)}%</p>
     {eligible ? (
      <p className={`mt-2 font-semibold ${result.classColor}`}>{result.classification}</p>
     ) : (
      <p className="mt-2 text-sm text-slate-600">Confirm that the current rule applies to see the estimated classification.</p>
     )}
     <p className="mt-3 text-sm text-slate-600">
      Calculation: ({yearTwo}% + 2 × {yearThree}%) ÷ 3, rounded to one decimal.
     </p>
    </div>
   )}
  </section>
 );
}
