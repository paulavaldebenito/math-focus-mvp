/** Family summaries use whole-number ratings, without changing the stored average. */
export const familyRating = (value: number) => String(Math.round(value));