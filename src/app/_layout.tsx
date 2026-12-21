import "../../global.css";
import { useEffect } from "react";
import * as SystemUI from "expo-system-ui";
import { Stack, ThemeProvider, DarkTheme, DefaultTheme } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import { ExpensesProvider } from "@/context/ExpensesContext";

const LightAppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#2563eb", // active tab tint, header buttons
    background: "#f3f4f6", // screen background
    card: "#ffffff", // header and tab bar surface
    text: "#111827",
    border: "#e5e7eb",
  },
};

const DarkAppTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: "#60a5fa",
    background: "#111827",
    card: "#1f2937",
    text: "#f3f4f6",
    border: "#374151",
  },
};

export default function RootLayout() {
  const scheme = useColorScheme();

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(scheme === "dark" ? "#111827" : "#f3f4f6");
  }, [scheme]);

  return (
    <ExpensesProvider>
      <ThemeProvider value={scheme === "dark" ? DarkAppTheme : LightAppTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="add"
            options={{ presentation: "modal", title: "Add Expense" }}
          />
          <Stack.Screen
            name="edit/[id]"
            options={{ presentation: "modal", title: "Edit Expense" }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </ExpensesProvider>
  );
}
