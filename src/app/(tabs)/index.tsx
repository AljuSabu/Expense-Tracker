import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Expense } from "../../types/expense";

const DUMMY_EXPENSES: Expense[] = [
  {
    id: "1",
    title: "Groceries",
    amount: 1250,
    category: "Food",
    date: "2026-11-28",
  },
  {
    id: "2",
    title: "Auto fare",
    amount: 120,
    category: "Transport",
    date: "2026-11-29",
  },
  {
    id: "3",
    title: "Netflix",
    amount: 649,
    category: "Entertainment",
    date: "2026-11-29",
  },
  {
    id: "4",
    title: "Electricity bill",
    amount: 1800,
    category: "Bills",
    date: "2026-11-30",
  },
];

export default function ExpensesScreen() {
  const router = useRouter();

  const total = DUMMY_EXPENSES.reduce((sum, e) => sum + e.amount, 0);

  return (
    <View style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Total spent</Text>
        <Text style={styles.summaryAmount}>₹{total.toFixed(2)}</Text>
      </View>

      <FlatList
        data={DUMMY_EXPENSES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No expenses yet. Add your first one!</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowMeta}>
                {item.category} · {item.date}
              </Text>
            </View>
            <Text style={styles.rowAmount}>₹{item.amount.toFixed(2)}</Text>
          </View>
        )}
      />

      <Pressable style={styles.fab} onPress={() => router.push("/add")}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  summary: {
    backgroundColor: "#2563eb",
    padding: 24,
    alignItems: "center",
  },
  summaryLabel: { color: "#dbeafe", fontSize: 14 },
  summaryAmount: { color: "white", fontSize: 32, fontWeight: "bold" },
  list: { padding: 16, gap: 10 },
  empty: { textAlign: "center", marginTop: 40, color: "#6b7280" },
  row: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rowTitle: { fontSize: 16, fontWeight: "600" },
  rowMeta: { fontSize: 13, color: "#6b7280", marginTop: 2 },
  rowAmount: { fontSize: 16, fontWeight: "bold" },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },
  fabText: { color: "white", fontSize: 28, lineHeight: 30 },
});
