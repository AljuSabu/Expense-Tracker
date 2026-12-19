import { useMemo, useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useExpenses } from "@/context/ExpensesContext";
import { CATEGORY_COLORS } from "@/constants/categories";

type Range = "month" | "all";

// "YYYY-MM" in the phone's local time
function currentMonthLocal() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return `${d.getFullYear()}-${month}`;
}

export default function StatsScreen() {
  const { expenses } = useExpenses();
  const [range, setRange] = useState<Range>("month");

  const { rows, total } = useMemo(() => {
    const month = currentMonthLocal();
    const filtered =
      range === "month"
        ? expenses.filter((e) => e.date.startsWith(month))
        : expenses;

    // Sum amounts per category
    const totals: Record<string, number> = {};
    for (const e of filtered) {
      totals[e.category] = (totals[e.category] ?? 0) + e.amount;
    }

    const rows = Object.entries(totals)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount);

    const total = rows.reduce((sum, r) => sum + r.amount, 0);
    return { rows, total };
  }, [expenses, range]);

  return (
    <ScrollView contentContainerClassName="grow bg-gray-100 p-4 dark:bg-gray-900">
      <View className="mb-4 flex-row rounded-[10px] bg-gray-200 p-1 dark:bg-gray-800">
        {(["month", "all"] as Range[]).map((r) => (
          <Pressable
            key={r}
            onPress={() => setRange(r)}
            className={`flex-1 items-center rounded-lg py-2 ${
              range === r ? "bg-white dark:bg-gray-700" : ""
            }`}
          >
            <Text
              className={
                range === r
                  ? "font-bold text-gray-900 dark:text-white"
                  : "font-medium text-gray-500 dark:text-gray-400"
              }
            >
              {r === "month" ? "This month" : "All time"}
            </Text>
          </Pressable>
        ))}
      </View>

      <View className="mb-5 items-center rounded-[14px] bg-blue-600 p-5">
        <Text className="text-sm text-blue-100">Total spent</Text>
        <Text className="text-3xl font-bold text-white">
          ₹{total.toFixed(2)}
        </Text>
      </View>

      {rows.length === 0 ? (
        <Text className="mt-8 text-center text-gray-500 dark:text-gray-400">
          No expenses in this period.
        </Text>
      ) : (
        rows.map((row) => {
          const percent = (row.amount / total) * 100;
          const color = CATEGORY_COLORS[row.category] ?? "#6b7280";
          return (
            <View key={row.category} className="mb-4">
              <View className="mb-1.5 flex-row justify-between">
                <Text className="text-[15px] font-semibold text-gray-900 dark:text-gray-100">
                  {row.category}
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-300">
                  ₹{row.amount.toFixed(2)} · {Math.round(percent)}%
                </Text>
              </View>
              <View className="h-3 overflow-hidden rounded-md bg-gray-200 dark:bg-gray-700">
                <View
                  className="h-full rounded-md"
                  style={{ width: `${percent}%`, backgroundColor: color }}
                />
              </View>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}
