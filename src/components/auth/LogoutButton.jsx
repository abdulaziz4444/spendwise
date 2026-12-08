import { signOut } from "@/lib/actions/auth";
import LogoutSubmit from "./LogoutSubmit";

export default function LogoutButton() {
  return (
    <form action={signOut}>
      <LogoutSubmit />
    </form>
  );
}
