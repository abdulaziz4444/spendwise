"use client";

import { useActionState } from "react";
import { deleteExpense } from "@/lib/actions/expenses";

const initialState = { error: null };

export default function DeleteExpenseButton({ expenseId,label }) {
  const deleteThisExpense = deleteExpense.bind(null, expenseId);
  const [state, formAction, isPending] = useActionState(
    deleteThisExpense,
    initialState
  );

  function handleSubmit(event) {
    if (!window.confirm(`Delete the ${label} expense? This can't be undone.`)) {
      event.preventDefault();
    }
  }

  return (
    <form action={formAction} onSubmit={handleSubmit}>
      <button
        type="submit"
        disabled={isPending}
        className="text-sm text-destructive hover:underline disabled:opacity-50"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
      {state.error && (
        <p className="mt-1 text-xs text-destructive">{state.error}</p>
      )}
    </form>
  );
}