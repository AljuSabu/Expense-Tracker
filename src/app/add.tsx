import { useRouter } from "expo-router";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpenses } from "@/context/ExpensesContext";
import { todayLocal } from "@/utils/date";

export default function AddScreen() {
  const router = useRouter();
  const { addExpense } = useExpenses();

  return (
    <ExpenseForm
      submitLabel="Save expense"
      onSubmit={(values) => {
        addExpense({ ...values, date: todayLocal() });
        router.back();
      }}
    />
  );
}
