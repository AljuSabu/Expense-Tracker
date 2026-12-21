const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Today's date in the phone's local time as "YYYY-MM-DD"
export function todayLocal() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

// Current month in the phone's local time as "YYYY-MM"
export function currentMonthLocal() {
  return todayLocal().slice(0, 7);
}

// "2026-11-28" -> "28 Nov 2026"
export function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso; // unexpected format: show as-is
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
