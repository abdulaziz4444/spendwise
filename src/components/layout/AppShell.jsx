import LogoutButton from "@/components/auth/LogoutButton";
import AppNav from "./AppNav";
import Logo from "./Logo";

export default function AppShell({ children }) {
  return (
    <>
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-10 px-5 sm:flex-nowrap sm:px-8">
          <div className="py-3">
            <Logo />
          </div>
          <div className="order-last w-full sm:order-none sm:w-auto sm:flex-1">
            <AppNav />
          </div>
          <LogoutButton />
        </div>
      </header>
      {children}
    </>
  );
}
