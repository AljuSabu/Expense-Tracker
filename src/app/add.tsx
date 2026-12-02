import { useRouter } from "expo-router";
import ExpenseForm from "@/components/ExpenseForm";
import { useExpenses } from "@/context/ExpensesContext";

// Today's date in the phone's local time as "YYYY-MM-DD"
function todayLocal() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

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
