"use client";

import { useState } from "react";
import { calculateCgpa, formatGpa } from "@/lib/gpa";
import type { GpaResult } from "@/lib/types";

interface CgpaCalculatorProps {
  semesterResult: GpaResult | null;
}

export function CgpaCalculator({ semesterResult }: CgpaCalculatorProps) {
  const [previousCgpa, setPreviousCgpa] = useState("");
  const [previousCredits, setPreviousCredits] = useState("");
  const [useManualSemesterGpa, setUseManualSemesterGpa] = useState(false);
  const [manualSemesterGpa, setManualSemesterGpa] = useState("");
  const [manualSemesterCredits, setManualSemesterCredits] = useState("");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleCalculate() {
    const prevCgpa = Number(previousCgpa);
    const prevCredits = Number(previousCredits);

    const currentGpa = useManualSemesterGpa
      ? Number(manualSemesterGpa)
      : semesterResult?.gpa;
    const currentCredits = useManualSemesterGpa
      ? Number(manualSemesterCredits)
      : semesterResult?.totalCreditHours;

    if (
      Number.isNaN(prevCgpa) ||
      Number.isNaN(prevCredits) ||
      currentGpa === undefined ||
      currentCredits === undefined ||
      Number.isNaN(currentGpa) ||
      Number.isNaN(currentCredits)
    ) {
      setError("Please fill out all fields with valid numbers.");
      setResult(null);
      return;
    }

    const cgpaResult = calculateCgpa(
      prevCgpa,
      prevCredits,
      currentGpa,
      currentCredits,
    );

    if (!cgpaResult) {
      setError(
        "Could not calculate CGPA. Ensure GPA values are between 0.00 and 4.00 and credits are positive.",
      );
      setResult(null);
      return;
    }

    setError(null);
    setResult(cgpaResult.cgpa);
  }

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
        <h2 className="text-base font-bold text-slate-900">
          CGPA Calculator
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Combine your historical academic record with this semester's result to calculate cumulative CGPA.
        </p>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="previous-cgpa"
              className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider"
            >
              Previous CGPA
            </label>
            <input
              id="previous-cgpa"
              type="number"
              min="0"
              max="4"
              step="0.01"
              value={previousCgpa}
              onChange={(event) => {
                setPreviousCgpa(event.target.value);
                setResult(null);
                setError(null);
              }}
              placeholder="e.g. 3.25"
              className="w-full border border-slate-200 px-4 py-2.5 rounded-lg text-sm text-slate-900 bg-slate-50/30 focus:bg-white focus:outline-none transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="previous-credits"
              className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider"
            >
              Previous Total Credits
            </label>
            <input
              id="previous-credits"
              type="number"
              min="0"
              step="1"
              value={previousCredits}
              onChange={(event) => {
                setPreviousCredits(event.target.value);
                setResult(null);
                setError(null);
              }}
              placeholder="e.g. 60"
              className="w-full border border-slate-200 px-4 py-2.5 rounded-lg text-sm text-slate-900 bg-slate-50/30 focus:bg-white focus:outline-none transition-all"
            />
            <p className="mt-1.5 text-xs text-slate-400">
              Completed credits before this semester (0 for first semester).
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-6">
          <label className="flex items-center gap-3 text-sm text-slate-700 font-semibold cursor-pointer select-none">
            <input
              type="checkbox"
              checked={useManualSemesterGpa}
              onChange={(event) => {
                setUseManualSemesterGpa(event.target.checked);
                setResult(null);
                setError(null);
              }}
              className="w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary accent-primary cursor-pointer"
            />
            Enter current semester GPA manually
          </label>

          {useManualSemesterGpa ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="manual-gpa"
                  className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Current Semester GPA
                </label>
                <input
                  id="manual-gpa"
                  type="number"
                  min="0"
                  max="4"
                  step="0.01"
                  value={manualSemesterGpa}
                  onChange={(event) => {
                    setManualSemesterGpa(event.target.value);
                    setResult(null);
                    setError(null);
                  }}
                  placeholder="e.g. 3.50"
                  className="w-full border border-slate-200 px-4 py-2.5 rounded-lg text-sm text-slate-900 bg-slate-50/30 focus:bg-white focus:outline-none transition-all"
                />
              </div>
              <div>
                <label
                  htmlFor="manual-credits"
                  className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider"
                >
                  Current Semester Credits
                </label>
                <input
                  id="manual-credits"
                  type="number"
                  min="0"
                  step="0.5"
                  value={manualSemesterCredits}
                  onChange={(event) => {
                    setManualSemesterCredits(event.target.value);
                    setResult(null);
                    setError(null);
                  }}
                  placeholder="e.g. 18"
                  className="w-full border border-slate-200 px-4 py-2.5 rounded-lg text-sm text-slate-900 bg-slate-50/30 focus:bg-white focus:outline-none transition-all"
                />
              </div>
            </div>
          ) : (
            <div className="mt-4 bg-slate-50 border border-slate-100 rounded-xl p-4 text-sm text-slate-600">
              {semesterResult ? (
                <div className="flex items-center justify-between">
                  <span>Using semester result:</span>
                  <span className="font-bold text-slate-800">
                    {formatGpa(semesterResult.gpa)} GPA ({semesterResult.totalCreditHours} Credit Hours)
                  </span>
                </div>
              ) : (
                <span className="text-slate-500 font-medium">
                  Calculate your semester GPA above first, or toggle manual entry.
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-slate-100 bg-slate-50/20 px-6 py-4">
        <button
          type="button"
          onClick={handleCalculate}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors shadow-sm"
        >
          Calculate CGPA
        </button>
      </div>

      {error && (
        <div className="px-6 pb-6">
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 text-sm text-rose-700 font-medium">
            {error}
          </div>
        </div>
      )}

      {result !== null && (
        <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-6">
          <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-widest">
                Cumulative CGPA
              </p>
              <p className="mt-1 text-5xl font-extrabold text-primary">
                {formatGpa(result)}
              </p>
            </div>
            <div className="border-t md:border-t-0 md:border-l border-emerald-100 pt-4 md:pt-0 md:pl-8 text-sm text-slate-600 font-medium">
              Calculated based on cumulative GPA weighted average across all academic credit hours.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
