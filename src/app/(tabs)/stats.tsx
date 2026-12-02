import { useMemo, useState } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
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
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.toggle}>
        {(["month", "all"] as Range[]).map((r) => (
          <Pressable
            key={r}
            onPress={() => setRange(r)}
            style={[styles.toggleBtn, range === r && styles.toggleBtnActive]}
          >
            <Text
              style={[
                styles.toggleText,
                range === r && styles.toggleTextActive,
              ]}
            >
              {r === "month" ? "This month" : "All time"}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total spent</Text>
        <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>
      </View>

      {rows.length === 0 ? (
        <Text style={styles.empty}>No expenses in this period.</Text>
      ) : (
        rows.map((row) => {
          const percent = (row.amount / total) * 100;
          const color = CATEGORY_COLORS[row.category] ?? "#6b7280";
          return (
            <View key={row.category} style={styles.barBlock}>
              <View style={styles.barHeader}>
                <Text style={styles.barLabel}>{row.category}</Text>
                <Text style={styles.barValue}>
                  ₹{row.amount.toFixed(2)} · {Math.round(percent)}%
                </Text>
              </View>
              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    { width: `${percent}%`, backgroundColor: color },
                  ]}
                />
              </View>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f3f4f6", flexGrow: 1 },
  toggle: {
    flexDirection: "row",
    backgroundColor: "#e5e7eb",
    borderRadius: 10,
    padding: 4,
    marginBottom: 16,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  toggleBtnActive: { backgroundColor: "white" },
  toggleText: { color: "#6b7280", fontWeight: "500" },
  toggleTextActive: { color: "#111827", fontWeight: "700" },
  totalCard: {
    backgroundColor: "#2563eb",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },
  totalLabel: { color: "#dbeafe", fontSize: 14 },
  totalAmount: { color: "white", fontSize: 30, fontWeight: "bold" },
  empty: { textAlign: "center", color: "#6b7280", marginTop: 30 },
  barBlock: { marginBottom: 16 },
  barHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  barLabel: { fontSize: 15, fontWeight: "600" },
  barValue: { fontSize: 14, color: "#4b5563" },
  track: {
    height: 12,
    backgroundColor: "#e5e7eb",
    borderRadius: 6,
    overflow: "hidden",
  },
  fill: { height: "100%", borderRadius: 6 },
});
