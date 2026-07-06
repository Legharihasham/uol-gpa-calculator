import { getGradePoints } from "./grading";
import type { Course, CgpaResult, GpaResult, LetterGrade } from "./types";

function isValidCourse(course: Course): course is Course & { grade: LetterGrade } {
  return (
    course.name.trim().length > 0 &&
    course.creditHours > 0 &&
    course.grade !== ""
  );
}

/**
 * Semester GPA = sum(grade points × credit hours) / sum(credit hours)
 */
export function calculateGpa(courses: Course[]): GpaResult | null {
  const validCourses = courses.filter(isValidCourse);

  if (validCourses.length === 0) {
    return null;
  }

  const totalCreditHours = validCourses.reduce(
    (sum, course) => sum + course.creditHours,
    0,
  );

  const qualityPoints = validCourses.reduce(
    (sum, course) => sum + getGradePoints(course.grade) * course.creditHours,
    0,
  );

  return {
    gpa: qualityPoints / totalCreditHours,
    totalCreditHours,
    qualityPoints,
  };
}

/**
 * Cumulative GPA = (previous quality points + current quality points) / total credits
 * where previous quality points = previous CGPA × previous credit hours.
 */
export function calculateCgpa(
  previousCgpa: number,
  previousCreditHours: number,
  currentGpa: number,
  currentCreditHours: number,
): CgpaResult | null {
  if (
    previousCgpa < 0 ||
    previousCgpa > 4 ||
    currentGpa < 0 ||
    currentGpa > 4 ||
    previousCreditHours < 0 ||
    currentCreditHours <= 0
  ) {
    return null;
  }

  const previousQualityPoints = previousCgpa * previousCreditHours;
  const currentQualityPoints = currentGpa * currentCreditHours;
  const totalCreditHours = previousCreditHours + currentCreditHours;

  if (totalCreditHours === 0) {
    return null;
  }

  return {
    cgpa: (previousQualityPoints + currentQualityPoints) / totalCreditHours,
    totalCreditHours,
  };
}

export function formatGpa(value: number): string {
  return value.toFixed(2);
}
