"use client";

import { useState } from "react";
import { calculateSheffieldHallam } from "@/lib/sheffield-hallam-classification.mjs";

type ModuleRow = { id: number; mark: string; credits: string };
const newRow = (id: number): ModuleRow => ({ id, mark: "", credits: "20" });
const initialRows = () => Array.from({ length: 6 }, (_, index) => newRow(index));
const formatAverage = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 6 });

export default function SheffieldHallamClassificationCalculator() {
 const [levelFive, setLevelFive] = useState("");
 const [eligible, setEligible] = useState(false);
 const [rows, setRows] = useState(initialRows);
 const [nextId, setNextId] = useState(6);
 const missingMark = rows.some(({ mark, credits }) => mark === "" && credits !== "" && credits !== "20");
 const calculation = eligible && levelFive !== "" && !missingMark
  ? calculateSheffieldHallam(Number(levelFive), rows.filter(({ mark }) => mark !== "").map(({ mark, credits }) => ({ mark: Number(mark), credits: Number(credits) })))
  : null;

 function updateRow(id: number, field: "mark" | "credits", value: string) {
  setRows((current) => current.map((row) => row.id === id ? { ...row, [field]: value } : row));
 }

 return (
  <section className="card" aria-labelledby="shu-classification-heading">
   <h2 id="shu-classification-heading" className="text-xl font-bold text-slate-900">Sheffield Hallam honours classification estimate</h2>
   <p className="mt-2 text-sm text-slate-600">
    For standard bachelor’s honours results confirmed after 2 November 2026 under Regulation 10.4.
    This estimate does not cover the older best-100-credit rules, transfers, course exceptions or integrated master’s degrees.
   </p>
   <label className="mt-4 flex items-start gap-2 text-sm text-slate-700">
    <input className="mt-0.5" type="checkbox" checked={eligible} onChange={(event) => setEligible(event.target.checked)} />
    <span>My degree uses the standard 120-credit rules above, with no transferred credits or course exceptions.</span>
   </label>

   <label className="mt-5 block max-w-xs">
    <span className="mb-1.5 block text-sm font-medium text-slate-700">Credit-weighted Level 5 average (%)</span>
    <input className="input-field" type="number" inputMode="decimal" min="0" max="100" step="0.01" value={levelFive} onChange={(event) => setLevelFive(event.target.value)} placeholder="e.g. 58" />
   </label>

   <fieldset className="mt-5">
    <legend className="font-semibold text-slate-900">Level 6 module marks and credits</legend>
    <p className="mt-1 text-sm text-slate-600">Enter all 120 marked credits and use up to two decimal places for marks. Change the default credit value for larger or smaller modules. Leave unused rows blank or remove them.</p>
    <div className="mt-3 grid gap-2">
     {rows.map((row, index) => (
      <div key={row.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2 sm:max-w-md">
       <label className="min-w-0 text-sm text-slate-700">
        <span className="mb-1 block">Module {index + 1} mark (%)</span>
        <input className="input-field min-w-0" type="number" inputMode="decimal" min="0" max="100" step="0.01" value={row.mark} onChange={(event) => updateRow(row.id, "mark", event.target.value)} placeholder="0–100" />
       </label>
       <label className="min-w-0 text-sm text-slate-700">
        <span className="mb-1 block">Module {index + 1} credits</span>
        <input className="input-field min-w-0" type="number" inputMode="numeric" min="1" max="120" step="1" value={row.credits} onChange={(event) => updateRow(row.id, "credits", event.target.value)} />
       </label>
       <button type="button" className="btn-secondary min-h-11 px-2 text-sm" aria-label={`Remove module ${index + 1}`} disabled={rows.length === 1} onClick={() => setRows((current) => current.filter(({ id }) => row.id !== id))}>Remove</button>
      </div>
     ))}
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
     <button type="button" className="btn-secondary" onClick={() => { setRows((current) => [...current, newRow(nextId)]); setNextId(nextId + 1); }}>Add Module</button>
     <button type="button" className="btn-secondary" onClick={() => { setRows(initialRows()); setNextId(6); setLevelFive(""); setEligible(false); }}>Reset All</button>
    </div>
   </fieldset>

   <div aria-live="polite" className="mt-5">
    {!eligible ? <p className="text-sm text-slate-600">Confirm that the current standard rules apply to show an estimate.</p>
     : levelFive === "" ? <p className="text-sm text-slate-600">Enter your Level 5 average to compare the two methods.</p>
     : missingMark ? <p className="text-sm text-slate-600">Fill in the mark for each changed credit value or remove the unused row.</p>
     : calculation?.error ? <p className="text-sm text-slate-600">{calculation.error}</p>
     : calculation?.best && (
     <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2">
       {[calculation.methodOne, calculation.methodTwo].map((result, index) => (
        <div key={index}>
         <p className="text-sm text-slate-600">{index === 0 ? "Method 1: 25% Level 5 + 75% Level 6" : "Method 2: 100% Level 6"}</p>
         <p className="font-semibold text-slate-900">{formatAverage.format(result.average)}% · {result.needsBoardCheck ? "Check boundary" : result.label}</p>
        </div>
       ))}
      </div>
      <p className="mt-4 text-sm text-slate-700">
       Level 6 profile: {calculation.creditProfile.map(({ threshold, credits }) => `${credits} credits at ${threshold}%+`).join(" · ")}.
      </p>
      {calculation.needsBoardCheck ? (
       <p className="mt-3 font-semibold text-slate-900">Near a published boundary. Ask your university how it handles the extra decimal places before relying on a classification.</p>
      ) : (
       <p className="mt-3 text-lg font-bold text-indigo-800">
        Estimated classification: {calculation.best.label} (Method {calculation.bestMethod}{calculation.best.borderline ? ", 60-credit borderline rule applied" : ""})
       </p>
      )}
      <p className="mt-2 text-sm text-slate-600">This does not check award eligibility. Your Assessment Board confirms your final award.</p>
     </div>
    )}
   </div>
  </section>
 );
}
