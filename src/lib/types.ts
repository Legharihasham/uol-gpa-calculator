export type LetterGrade = "A" | "A-" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F";

export interface Course {
  id: string;
  name: string;
  creditHours: number;
  grade: LetterGrade | "";
}

export interface GpaResult {
  gpa: number;
  totalCreditHours: number;
  qualityPoints: number;
}

export interface CgpaResult {
  cgpa: number;
  totalCreditHours: number;
}
