export const formatSalary = (
  salaryMin: string,
  salaryMax: string,
  language: string,
) => {
  const salaryMinFormat = new Intl.NumberFormat(language).format(
    Number(salaryMin),
  );
  const salaryMaxFormat = new Intl.NumberFormat(language).format(
    Number(salaryMax),
  );
  return `${salaryMinFormat} - ${salaryMaxFormat} ₴`;
};
