"use client";

import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";

export default function LogoutSubmit() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant="ghost" className="-mr-4 text-muted-foreground" disabled={pending}>
      {pending ? "Logging out..." : "Log out"}
    </Button>
  );  
}
