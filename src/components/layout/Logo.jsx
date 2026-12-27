import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="rounded-sm text-xl font-extrabold tracking-tight text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      Spendwise
    </Link>
  );
}
