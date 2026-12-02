import { createContext, useContext, useState, ReactNode } from "react";
import { Expense } from "../types/expense";

type ExpensesContextType = {
  expenses: Expense[];
  addExpense: (data: Omit<Expense, "id">) => void;
  deleteExpense: (id: string) => void;
};

const INITIAL_EXPENSES: Expense[] = [
  {
    id: "1",
    title: "Groceries",
    amount: 1250,
    category: "Food",
    date: "2026-11-28",
  },
  {
    id: "2",
    title: "Auto fare",
    amount: 120,
    category: "Transport",
    date: "2026-11-29",
  },
];

const ExpensesContext = createContext<ExpensesContextType | undefined>(
  undefined,
);

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);

  const addExpense = (data: Omit<Expense, "id">) => {
    const newExpense: Expense = { ...data, id: Date.now().toString() };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <ExpensesContext.Provider value={{ expenses, addExpense, deleteExpense }}>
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
