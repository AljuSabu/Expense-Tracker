import {
  View,
  Text,
  FlatList,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { formatDate } from "@/utils/date";
import { formatAmount } from "@/utils/format";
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
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      <View className="bg-primary p-6 items-center">
        <Text className="text-primary-foreground opacity-80 text-sm">
          Total spent
        </Text>
        <Text className="	text-primary-foreground text-[32px] font-bold">
          {formatAmount(total)}
        </Text>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4 gap-2.5"
        ListEmptyComponent={
          <Text className="text-center mt-10 text-muted">
            No expenses yet. Add your first one!
          </Text>
        }
        renderItem={({ item }) => (
          <Pressable
            className="bg-card rounded-xl p-4 flex-row justify-between items-center"
            onPress={() =>
              router.push({ pathname: "/edit/[id]", params: { id: item.id } })
            }
            onLongPress={() => confirmDelete(item.id, item.title)}
          >
            <View>
              <Text className="text-base font-semibold text-foreground">
                {item.title}
              </Text>
              <Text className="text-[13px] text-muted mt-0.5">
                {item.category} · {formatDate(item.date)}
              </Text>
            </View>
            <Text className="text-base font-bold text-foreground">
              {formatAmount(item.amount)}
            </Text>
          </Pressable>
        )}
      />

      <Pressable
        className="absolute right-5 bottom-5 w-14 h-14 rounded-full bg-primary items-center justify-center"
        style={{ elevation: 4 }}
        onPress={() => router.push("/add")}
      >
        <Text className="text-primary-foreground text-[28px] leading-[30px]">
          +
        </Text>
      </Pressable>
    </View>
  );
}
