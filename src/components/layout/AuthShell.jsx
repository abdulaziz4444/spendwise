import Logo from "./Logo";

export default function AuthShell({ children, footer }) {
  return (
    <>
      <header className="border-b px-5 py-5 sm:px-8">
        <Logo />
      </header>
      <main className="mx-auto w-full max-w-md flex-1 px-5 py-12 sm:py-16">
        {children}
      </main>
      {footer && (
        <footer className="px-5 py-6 text-center text-sm text-muted-foreground">
          {footer}
        </footer>
      )}
    </>
  );
}
