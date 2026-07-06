import type { Metadata } from "next";
import { CalculatorPageContent } from "@/components/CalculatorPageContent";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "GPA Calculator | University of Lahore",
  description:
    "Calculate semester GPA and cumulative CGPA using the University of Lahore grading policy.",
};

export default function GpaCalculatorPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-brand-bg">
        <div className="mx-auto max-w-5xl px-6 py-10">
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              GPA & CGPA Calculator
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Add your subjects, credit hours, and grades below to compute your semester GPA. Use the CGPA section to integrate previous grades and credit hours.
            </p>
          </div>
          <CalculatorPageContent />
        </div>
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-10 text-sm text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            GPA = Σ(grade points × credit hours) ÷ Σ(credit hours).
          </div>
          <div className="text-xs text-slate-400">
            CGPA combines previous and current quality points over total credit hours.
          </div>
        </div>
      </footer>
    </>
  );
}
