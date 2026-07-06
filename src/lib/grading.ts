import type { LetterGrade } from "./types";

export interface GradeDefinition {
  grade: LetterGrade;
  points: number;
  minPercentage: number;
  maxPercentage: number | null;
}

/**
 * University of Lahore grading scale.
 * Percentage boundaries follow the official policy:
 * A: >= 85%, A-: 80–84.99%, B+: 75–79.99%, etc.
 */
export const GRADE_SCALE: readonly GradeDefinition[] = [
  { grade: "A", points: 4.0, minPercentage: 85, maxPercentage: null },
  { grade: "A-", points: 3.75, minPercentage: 80, maxPercentage: 85 },
  { grade: "B+", points: 3.5, minPercentage: 75, maxPercentage: 80 },
  { grade: "B", points: 3.0, minPercentage: 70, maxPercentage: 75 },
  { grade: "C+", points: 2.5, minPercentage: 65, maxPercentage: 70 },
  { grade: "C", points: 2.0, minPercentage: 60, maxPercentage: 65 },
  { grade: "D+", points: 1.5, minPercentage: 55, maxPercentage: 60 },
  { grade: "D", points: 1.0, minPercentage: 50, maxPercentage: 55 },
  { grade: "F", points: 0.0, minPercentage: 0, maxPercentage: 50 },
] as const;

export const LETTER_GRADES: readonly LetterGrade[] = GRADE_SCALE.map(
  (entry) => entry.grade,
);

export function getGradePoints(grade: LetterGrade): number {
  const entry = GRADE_SCALE.find((item) => item.grade === grade);
  if (!entry) {
    throw new Error(`Unknown grade: ${grade}`);
  }
  return entry.points;
}

export function percentageToGrade(percentage: number): LetterGrade {
  if (percentage < 0 || percentage > 100) {
    throw new Error("Percentage must be between 0 and 100.");
  }

  for (const entry of GRADE_SCALE) {
    const meetsMinimum = percentage >= entry.minPercentage;
    const belowMaximum =
      entry.maxPercentage === null || percentage < entry.maxPercentage;

    if (meetsMinimum && belowMaximum) {
      return entry.grade;
    }
  }

  return "F";
}

export function formatGradePoints(points: number): string {
  return points.toFixed(2);
}
