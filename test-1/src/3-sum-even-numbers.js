export function sumEvenNumbers(data) {
  let total = 0;

  for (const value of Object.values(data)) {
    if (typeof value === "number" && value % 2 === 0) {
      total += value;
    } else if (
      typeof value === "object" &&
      value !== null &&
      !Array.isArray(value)
    ) {
      total += sumEvenNumbers(value);
    }
  }

  return total;
}
