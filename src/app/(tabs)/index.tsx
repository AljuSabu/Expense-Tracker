import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Alert, ActivityIndicator } from "react-native";
import { useExpenses } from "@/context/ExpensesContext";

export default function ExpensesScreen() {
  const router = useRouter();

  const { expenses, isLoaded, deleteExpense } = useExpenses();

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const confirmDelete = (id: string, title: string) => {
    Alert.alert("Delete expense", `Remove "${title}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteExpense(id),
      },
    ]);
  };

  if (!isLoaded) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Total spent</Text>
        <Text style={styles.summaryAmount}>₹{total.toFixed(2)}</Text>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>No expenses yet. Add your first one!</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() =>
              router.push({ pathname: "/edit/[id]", params: { id: item.id } })
            }
            onLongPress={() => confirmDelete(item.id, item.title)}
          >
            <View>
              <Text style={styles.rowTitle}>{item.title}</Text>
              <Text style={styles.rowMeta}>
                {item.category} · {item.date}
              </Text>
            </View>
            <Text style={styles.rowAmount}>₹{item.amount.toFixed(2)}</Text>
          </Pressable>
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
