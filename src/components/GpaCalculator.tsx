"use client";

import { useState } from "react";
import { calculateGpa, formatGpa } from "@/lib/gpa";
import { LETTER_GRADES } from "@/lib/grading";
import type { Course, GpaResult } from "@/lib/types";

function createEmptyCourse(): Course {
  return {
    id: crypto.randomUUID(),
    name: "",
    creditHours: 0,
    grade: "",
  };
}

interface GpaCalculatorProps {
  onGpaCalculated?: (result: GpaResult | null) => void;
}

export function GpaCalculator({ onGpaCalculated }: GpaCalculatorProps) {
  const [courses, setCourses] = useState<Course[]>([createEmptyCourse()]);
  const [result, setResult] = useState<GpaResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function updateCourse(id: string, updates: Partial<Course>) {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id ? { ...course, ...updates } : course,
      ),
    );
    setResult(null);
    setError(null);
  }

  function addCourse() {
    setCourses((prev) => [...prev, createEmptyCourse()]);
    setResult(null);
    setError(null);
  }

  function removeCourse(id: string) {
    setCourses((prev) => {
      const next = prev.filter((course) => course.id !== id);
      return next.length > 0 ? next : [createEmptyCourse()];
    });
    setResult(null);
    setError(null);
  }

  function handleCalculate() {
    const gpaResult = calculateGpa(courses);

    if (!gpaResult) {
      setError(
        "Please add at least one subject with a valid name, credit hours, and grade.",
      );
      setResult(null);
      onGpaCalculated?.(null);
      return;
    }

    setError(null);
    setResult(gpaResult);
    onGpaCalculated?.(gpaResult);
  }

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
        <h2 className="text-base font-bold text-slate-900">
          Semester GPA Calculator
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Enter each course details to compute your GPA for the current semester.
        </p>
      </div>

      <div className="divide-y divide-slate-100 px-6">
        {courses.map((course, index) => (
          <div key={course.id} className="grid gap-4 py-6 sm:grid-cols-12 items-end">
            <div className="sm:col-span-5">
              <label
                htmlFor={`subject-${course.id}`}
                className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider"
              >
                Subject {index + 1}
              </label>
              <input
                id={`subject-${course.id}`}
                type="text"
                value={course.name}
                onChange={(event) =>
                  updateCourse(course.id, { name: event.target.value })
                }
                placeholder="e.g. Calculus I"
                className="w-full border border-slate-200 px-4 py-2.5 rounded-lg text-sm text-slate-900 bg-slate-50/30 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor={`credits-${course.id}`}
                className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider"
              >
                Credit Hours
              </label>
              <input
                id={`credits-${course.id}`}
                type="number"
                min="0"
                step="0.5"
                value={course.creditHours || ""}
                onChange={(event) =>
                  updateCourse(course.id, {
                    creditHours: Number(event.target.value) || 0,
                  })
                }
                placeholder="e.g. 3"
                className="w-full border border-slate-200 px-4 py-2.5 rounded-lg text-sm text-slate-900 bg-slate-50/30 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor={`grade-${course.id}`}
                className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider"
              >
                Grade
              </label>
              <select
                id={`grade-${course.id}`}
                value={course.grade}
                onChange={(event) =>
                  updateCourse(course.id, {
                    grade: event.target.value as Course["grade"],
                  })
                }
                className="w-full border border-slate-200 bg-slate-50/30 px-4 py-2.5 rounded-lg text-sm text-slate-900 focus:bg-white focus:outline-none transition-all cursor-pointer"
              >
                <option value="">Select Grade</option>
                {LETTER_GRADES.map((grade) => (
                  <option key={grade} value={grade}>
                    {grade}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={() => removeCourse(course.id)}
                className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700 border border-transparent rounded-lg transition-colors flex items-center justify-center"
                aria-label={`Remove subject ${index + 1}`}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/20 px-6 py-4">
        <button
          type="button"
          onClick={addCourse}
          className="px-5 py-2.5 text-sm font-semibold text-primary border-2 border-primary hover:bg-emerald-50/40 rounded-lg transition-colors"
        >
          + Add Subject
        </button>
        <button
          type="button"
          onClick={handleCalculate}
          className="px-6 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors shadow-sm"
        >
          Calculate GPA
        </button>
      </div>

      {error && (
        <div className="px-6 pb-6">
          <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 text-sm text-rose-700 font-medium">
            {error}
          </div>
        </div>
      )}

      {result && (
        <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-6">
          <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-widest">
                Semester Result
              </p>
              <p className="mt-1 text-5xl font-extrabold text-primary">
                {formatGpa(result.gpa)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 border-t md:border-t-0 md:border-l border-emerald-100 pt-4 md:pt-0 md:pl-8 text-sm">
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Total Credit Hours</p>
                <p className="mt-0.5 text-lg font-bold text-slate-800">{result.totalCreditHours}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Quality Points</p>
                <p className="mt-0.5 text-lg font-bold text-slate-800">{formatGpa(result.qualityPoints)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
