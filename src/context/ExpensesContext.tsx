import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Expense } from "@/types/expense";

const STORAGE_KEY = "expenses:v1";

type ExpensesContextType = {
  expenses: Expense[];
  isLoaded: boolean;
  addExpense: (data: Omit<Expense, "id">) => void;
  updateExpense: (id: string, data: Omit<Expense, "id">) => void;
  deleteExpense: (id: string) => void;
};

const ExpensesContext = createContext<ExpensesContextType | undefined>(
  undefined,
);

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  //Load saved expenses once, when the app starts
  useEffect(() => {
    const load = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) {
          setExpenses(JSON.parse(json));
        }
      } catch (e) {
        console.warn("Failed to load expenses", e);
      } finally {
        setIsLoaded(true);
      }
    };
    load();
  }, []);

  //Save whenever expenses change (but only after the first load finishes)
  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses)).catch((e) =>
      console.warn("Failed to save expenses", e),
    );
  }, [expenses, isLoaded]);

  const addExpense = (data: Omit<Expense, "id">) => {
    const newExpense: Expense = { ...data, id: Date.now().toString() };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const updateExpense = (id: string, data: Omit<Expense, "id">) => {
    setExpenses((prev) => prev.map((e) => (e.id === id ? { ...data, id } : e)));
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <ExpensesContext.Provider
      value={{ expenses, isLoaded, addExpense, updateExpense, deleteExpense }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  const ctx = useContext(ExpensesContext);
  if (!ctx) {
    throw new Error("useExpenses must be used inside ExpensesProvider");
  }
  return ctx;
}
