import { View, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpenses } from "@/context/ExpensesContext";

export default function EditScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { expenses, updateExpense } = useExpenses();

  const expense = expenses.find((e) => e.id === id);

  if (!expense) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Expense not found.</Text>
      </View>
    );
  }

  return (
    <ExpenseForm
      submitLabel="Update expense"
      initialValues={{
        title: expense.title,
        amount: expense.amount,
        category: expense.category,
      }}
      onSubmit={(values) => {
        updateExpense(expense.id, { ...values, date: expense.date });
        router.back();
      }}
    />
  );
}
