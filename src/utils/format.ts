// 123456.5 -> "₹1,23,456.50" (Indian digit grouping)
export function formatAmount(amount: number) {
  const [intPart, decimals] = amount.toFixed(2).split(".");

  const lastThree = intPart.slice(-3);
  const rest = intPart.slice(0, -3);

  // Put a comma between every pair of digits in the part before the last three
  const grouped = rest
    ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree
    : lastThree;

  return `₹${grouped}.${decimals}`;
}