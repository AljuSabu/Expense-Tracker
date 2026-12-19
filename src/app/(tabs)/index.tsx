import {
  View,
  Text,
  FlatList,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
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
      <View className="flex-1 items-center justify-center bg-background dark:bg-gray-900">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background dark:bg-gray-900">
      <View className="bg-primary p-6 items-center">
        <Text className="text-primary-tint text-sm">Total spent</Text>
        <Text className="text-white text-[32px] font-bold">
          ₹{total.toFixed(2)}
        </Text>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4 gap-2.5"
        ListEmptyComponent={
          <Text className="text-center mt-10 text-muted dark:text-gray-400">
            No expenses yet. Add your first one!
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            className="bg-white dark:bg-gray-800 rounded-xl p-4 flex-row justify-between items-center"
            onPress={() =>
              router.push({ pathname: "/edit/[id]", params: { id: item.id } })
            }
            onLongPress={() => confirmDelete(item.id, item.title)}
          >
            <View>
              <Text className="text-base font-semibold text-gray-900 dark:text-gray-100">
                {item.title}
              </Text>
              <Text className="text-[13px] text-muted dark:text-gray-400 mt-0.5">
                {item.category} · {item.date}
              </Text>
            </View>
            <Text className="text-base font-bold text-gray-900 dark:text-gray-100">
              ₹{item.amount.toFixed(2)}
            </Text>
          </Pressable>
        )}
      />

      <Pressable
        className="absolute right-5 bottom-5 w-14 h-14 rounded-full bg-primary items-center justify-center"
        style={{ elevation: 4 }}
        onPress={() => router.push("/add")}
      >
        <Text className="text-white text-[28px] leading-[30px]">+</Text>
      </Pressable>
    </View>
  );
}
