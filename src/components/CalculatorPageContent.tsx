"use client";

import { useState } from "react";
import { CgpaCalculator } from "@/components/CgpaCalculator";
import { GpaCalculator } from "@/components/GpaCalculator";
import { GradingReference } from "@/components/GradingReference";
import type { GpaResult } from "@/lib/types";

export function CalculatorPageContent() {
  const [semesterResult, setSemesterResult] = useState<GpaResult | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {/* Calculators (Main Area) */}
      <div className="lg:col-span-2 space-y-8">
        <GpaCalculator onGpaCalculated={setSemesterResult} />
        <CgpaCalculator semesterResult={semesterResult} />
      </div>
      
      {/* Reference scale (Sidebar) */}
      <div className="lg:col-span-1">
        <GradingReference />
      </div>
    </div>
  );
}
