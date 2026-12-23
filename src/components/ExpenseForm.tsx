import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  useColorScheme,
} from "react-native";
import { CATEGORIES } from "@/constants/categories";
import { Expense } from "@/types/expense";

export type ExpenseFormValues = Pick<Expense, "title" | "amount" | "category">;

type Props = {
  initialValues?: ExpenseFormValues;
  submitLabel: string;
  onSubmit: (values: ExpenseFormValues) => void;
};

export default function ExpenseForm({
  initialValues,
  submitLabel,
  onSubmit,
}: Props) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [amount, setAmount] = useState(
    initialValues ? String(initialValues.amount) : "",
  );
  const [category, setCategory] = useState(
    initialValues?.category ?? CATEGORIES[0],
  );

  const scheme = useColorScheme();
  const placeholderColor = scheme === "dark" ? "#9ca3af" : "#6b7280";

  const handleSubmit = () => {
    const parsedAmount = parseFloat(amount);

    if (!title.trim()) {
      Alert.alert("Missing title", "Please enter what you spent on.");
      return;
    }
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert("Invalid amount", "Please enter an amount greater than 0.");
      return;
    }

    onSubmit({ title: title.trim(), amount: parsedAmount, category });
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerClassName="p-5"
        keyboardShouldPersistTaps="handled"
      >
        <Text className="mb-1.5 mt-4 text-sm font-semibold text-foreground">
          Title
        </Text>
        <TextInput
          className="rounded-[10px] border border-border bg-card p-3 text-base text-foreground"
          placeholder="e.g. Lunch"
          placeholderTextColor={placeholderColor}
          value={title}
          onChangeText={setTitle}
        />

        <Text className="mb-1.5 mt-4 text-sm font-semibold text-foreground">
          Amount (₹)
        </Text>
        <TextInput
          className="rounded-[10px] border border-border bg-card p-3 text-base text-foreground"
          placeholder="0.00"
          placeholderTextColor={placeholderColor}
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />

        <Text className="mb-1.5 mt-4 text-sm font-semibold text-foreground">
          Category
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Pressable
              key={c}
              onPress={() => setCategory(c)}
              className={`rounded-full px-3.5 py-2 ${
                category === c ? "bg-primary" : "bg-surface"
              }`}
            >
              <Text
                className={
                  category === c
                    ? "font-semibold text-primary-foreground"
                    : "text-foreground"
                }
              >
                {c}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          className="mt-7 items-center rounded-xl bg-primary p-4"
          onPress={handleSubmit}
        >
          <Text className="text-base font-bold text-primary-foreground">
            {submitLabel}
          </Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
