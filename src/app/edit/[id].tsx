import { View, Text, Pressable, Alert } from "react-native";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpenses } from "@/context/ExpensesContext";

export default function EditScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { expenses, updateExpense, deleteExpense } = useExpenses();

  const expense = expenses.find((e) => e.id === id);

  if (!expense) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-foreground">Expense not found.</Text>
      </View>
    );
  }

  const confirmDelete = () => {
    Alert.alert("Delete expense", `Remove "${expense.title}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteExpense(expense.id);
          router.back();
        },
      },
    ]);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={confirmDelete} hitSlop={12}>
              <Ionicons name="trash-outline" size={22} color="#ef4444" />
            </Pressable>
          ),
        }}
      />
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
    </>
  );
}
