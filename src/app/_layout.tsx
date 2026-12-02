import { Stack } from "expo-router";
import { ExpensesProvider } from "../context/ExpensesContext";

export default function RootLayout() {
  return (
    <ExpensesProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="add"
          options={{ presentation: "modal", title: "Add Expense" }}
        />
      </Stack>
    </ExpensesProvider>
  );
}
