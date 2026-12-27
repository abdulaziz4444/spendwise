"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUp } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState = {};

export default function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUp, initialState);

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
      <p className="mt-2 text-muted-foreground">Start tracking your spending.</p>

        <form action={formAction} noValidate className="mt-8 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              aria-invalid={Boolean(state.fieldErrors?.name)}
              name="name"
              autoComplete="name"
              defaultValue={state.name}
            />
            {state.fieldErrors?.name && (
              <p className="text-sm text-destructive">
                {state.fieldErrors.name[0]}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              aria-invalid={Boolean(state.fieldErrors?.email)}
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={state.email}
            />
            {state.fieldErrors?.email && (
              <p className="text-sm text-destructive">
                {state.fieldErrors.email[0]}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              aria-invalid={Boolean(state.fieldErrors?.password)}
              name="password"
              type="password"
              autoComplete="new-password"
            />
            {state.fieldErrors?.password && (
              <p className="text-sm text-destructive">
                {state.fieldErrors.password[0]}
              </p>
            )}
          </div>

          {state.error && <p className="text-sm text-destructive">{state.error}</p>}

          {state.message && (
            <p className="rounded-md bg-secondary p-3 text-sm text-primary">
              {state.message}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={isPending}>
            {isPending ? "Creating account..." : "Sign up"}
          </Button>
        </form>

        <p className="mt-6 text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary underline underline-offset-4">
            Log in
          </Link>
        </p>
    </div>
  );
}
