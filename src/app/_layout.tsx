import "../../global.css";
import { Stack } from "expo-router";
import { ExpensesProvider } from "@/context/ExpensesContext";

export default function RootLayout() {
  return (
    <ExpensesProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="edit/[id]"
          options={{ presentation: "modal", title: "Edit Expense" }}
        />
      </Stack>
    </ExpensesProvider>
  );
}
