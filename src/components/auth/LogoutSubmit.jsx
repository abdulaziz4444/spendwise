"use client";

import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";

export default function LogoutSubmit() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant="outline" disabled={pending}>
      {pending ? "Logging out..." : "Log out"}
    </Button>
  );  
}
