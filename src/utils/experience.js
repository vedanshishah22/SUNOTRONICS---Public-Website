/**
 * Calculates the years of experience since 1992 based on the current year.
 */
export const getYearsOfExperience = () => {
  const currentYear = new Date().getFullYear();
  return currentYear - 1992;
};

export const yearsOfExp = getYearsOfExperience();
