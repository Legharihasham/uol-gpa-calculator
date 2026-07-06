import { GRADE_SCALE } from "@/lib/grading";

export function GradingReference() {
  return (
    <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="border-b border-slate-100 bg-slate-50/50 px-6 py-4">
        <h2 className="text-base font-bold text-slate-900">
          UoL Grading Scale
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Official University of Lahore letter grades & points.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
              <th className="px-6 py-3 font-semibold">
                Class Score
              </th>
              <th className="px-6 py-3 font-semibold">Grade</th>
              <th className="px-6 py-3 font-semibold text-right">
                Grade Points
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {GRADE_SCALE.map((entry) => {
              const isPassing = entry.grade !== "F";
              return (
                <tr
                  key={entry.grade}
                  className="hover:bg-slate-50/50 transition-colors"
                >
                  <td className="px-6 py-3 text-slate-600 font-medium">
                    {entry.maxPercentage === null
                      ? `${entry.minPercentage}% or above`
                      : `${entry.minPercentage}% – below ${entry.maxPercentage}%`}
                  </td>
                  <td className="px-6 py-3">
                    <span
                      className={`inline-flex items-center justify-center font-bold px-2.5 py-0.5 rounded-full text-xs ${
                        isPassing
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {entry.grade}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right font-semibold text-slate-700">
                    {entry.points.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
