"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState = {};

export default function ExpenseForm({
  action,
  categories,
  today,
  expense,
  submitLabel = "Save expense",
}) {
  const [state, formAction, isPending] = useActionState(action, initialState);
  const values = state.values ?? {
    amount: expense ? String(expense.amount) : "",
    categoryId: expense?.category_id ?? "",
    spentOn: expense?.spent_on ?? today,
    note: expense?.note ?? "",
  };

  return (
    <form action={formAction} noValidate className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          aria-invalid={Boolean(state.fieldErrors?.amount)}
          name="amount"
          inputMode="decimal"
          placeholder="450.00"
          defaultValue={values.amount}
        />
        {state.fieldErrors?.amount && (
          <p className="text-sm text-destructive">{state.fieldErrors.amount[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="categoryId">Category</Label>
        <select
          id="categoryId"
          aria-invalid={Boolean(state.fieldErrors?.categoryId)}
          name="categoryId"
          defaultValue={values.categoryId}
          className="h-11 w-full rounded-md border border-input bg-background px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm"
        >
          <option value="">No category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {state.fieldErrors?.categoryId && (
          <p className="text-sm text-destructive">
            {state.fieldErrors.categoryId[0]}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="spentOn">Date</Label>
        <Input
          id="spentOn"
          aria-invalid={Boolean(state.fieldErrors?.spentOn)}
          name="spentOn"
          type="date"
          defaultValue={values.spentOn}
        />
        {state.fieldErrors?.spentOn && (
          <p className="text-sm text-destructive">{state.fieldErrors.spentOn[0]}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="note">Note (optional)</Label>
        <Input
          id="note"
          aria-invalid={Boolean(state.fieldErrors?.note)}
          name="note"
          maxLength={200}
          placeholder="Lunch with team"
          defaultValue={values.note}
        />
        {state.fieldErrors?.note && (
          <p className="text-sm text-destructive">{state.fieldErrors.note[0]}</p>
        )}
      </div>

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}

      <div className="flex items-center gap-5 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : submitLabel}
        </Button>
        <Link href="/expenses" className="text-sm font-semibold text-primary underline underline-offset-4">
          Cancel
        </Link>
      </div>
    </form>
  );
}
