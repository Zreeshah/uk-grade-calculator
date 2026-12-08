// University of Leeds Academic Regulations for Taught Programmes, §§9.2 and 10.4.4–10.4.7.
// The standard classified-honours calculation uses an exact 1:2 weighting.
// Classification averages are rounded to one decimal before applying the 0.5 rule.

/**
 * @param {number} yearTwo
 * @param {number} yearThree
 */
export function calculateLeedsClassification(yearTwo, yearThree) {
 if (![yearTwo, yearThree].every((mark) => Number.isFinite(mark) && mark >= 0 && mark <= 100)) return null;

 // Work in tenths so the thresholds below are exact integers. The epsilon
 // guards against floating-point drift immediately below a half-tenth.
 const tenths = Math.round(((yearTwo + 2 * yearThree) * 10) / 3 + Number.EPSILON * 1024);
 const average = tenths / 10;
 if (tenths >= 695) return { average, classification: "First Class Honours (1st)", classColor: "grade-first" };
 if (tenths >= 595) return { average, classification: "Upper Second Class Honours (2:1)", classColor: "grade-two-one" };
 if (tenths >= 495) return { average, classification: "Lower Second Class Honours (2:2)", classColor: "grade-two-two" };
 if (tenths >= 395) return { average, classification: "Third Class Honours (3rd)", classColor: "grade-third" };
 return { average, classification: "Below the classified honours threshold", classColor: "text-red-700" };
}
