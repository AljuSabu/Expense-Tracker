import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function ExpensesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Expenses</Text>
      <Link href="/add" style={styles.link}>
        + Add expense
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 12 },
  link: { fontSize: 16, color: "#2563eb" },
});