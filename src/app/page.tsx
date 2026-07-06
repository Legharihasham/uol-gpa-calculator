import Link from "next/link";
import { Header } from "@/components/Header";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-brand-bg flex flex-col justify-center">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white border-b border-slate-200 py-16 sm:py-24">
          {/* Subtle green decoration - static background elements */}
          <div className="absolute right-0 top-0 -mr-40 -mt-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="mx-auto max-w-5xl px-6 relative z-10">
            {/* University Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 text-primary text-xs font-bold uppercase tracking-widest rounded-full">
              <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
              University of Lahore
            </div>
            
            <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              Calculate your <span className="text-primary">GPA & CGPA</span> with absolute precision
            </h1>
            
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Compute your semester GPA and cumulative CGPA using the official
              University of Lahore academic policy. All calculations run instantly 
              in your browser — private, secure, and sign-in free.
            </p>
            
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/gpa-calculator"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-md transition-colors"
              >
                Open Calculator
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-slate-600 hover:text-primary hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="how-it-works" className="bg-brand-bg py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-10">
              Application Features
            </h2>
            
            <div className="grid gap-6 sm:grid-cols-3">
              {/* Feature 1 */}
              <div className="border border-slate-200 bg-white p-8 rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center justify-center text-primary font-bold text-sm mb-6">
                    A
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Accurate Grading
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Uses official UoL letter grades and grade points from A (4.00) down to F (0.00) for exact results.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="border border-slate-200 bg-white p-8 rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center justify-center text-primary font-bold text-sm mb-6">
                    Σ
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Semester GPA
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Add subjects with corresponding credit hours and grades to compute your weighted semester average.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="border border-slate-200 bg-white p-8 rounded-2xl shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center justify-center text-primary font-bold text-sm mb-6">
                    CGPA
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    CGPA Integration
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    Input your previous total credit hours and cumulative GPA to compute your updated overall CGPA instantly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-10 text-sm text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} University of Lahore GPA Calculator.
          </div>
          <div className="text-xs text-slate-400">
            For academic reference only. Always cross-verify with your official university transcript.
          </div>
        </div>
      </footer>
    </>
  );
}
