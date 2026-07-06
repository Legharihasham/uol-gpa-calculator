import type { Metadata } from "next";
import { Header } from "@/components/Header";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | UoL GPA Calculator",
  description: "About the University of Lahore GPA and CGPA Calculator.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-brand-bg flex flex-col justify-center py-16">
        <div className="mx-auto max-w-2xl px-6 w-full">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12 text-center">
            {/* Logo element */}
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 border border-emerald-100 text-primary text-2xl font-extrabold rounded-2xl mb-6">
              UoL
            </div>
            
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              Project Status
            </h1>
            
            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              We&apos;re still processing and the project will be live soon.
            </p>
            
            <div className="mt-8 p-4 bg-amber-50/50 border border-amber-100 rounded-xl text-sm text-amber-800 font-medium max-w-md mx-auto">
              Our engineering team is finalizing the calculations and visual components according to the latest university guidelines.
            </div>
            
            <div className="mt-10">
              <Link
                href="/"
                className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-lg transition-colors shadow-sm"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} University of Lahore GPA Calculator. All rights reserved.
        </div>
      </footer>
    </>
  );
}
