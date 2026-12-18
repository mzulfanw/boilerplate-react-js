import type { ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/features/auth/store";
import { cn } from "@/lib/utils";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

const navLinkClass = cn(
  "rounded-sm px-3 py-2 text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink",
  focusRing,
);

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-cobalt selection:text-white">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <header className="border-b border-line/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link
          to="/"
          className={cn("flex items-center gap-2.5 rounded-sm", focusRing)}
        >
          <KeelMark className="size-7" />
          <span className="font-display text-lg font-semibold tracking-tight">
            keel
          </span>
          <span className="hidden font-mono text-xs text-ink-muted sm:inline">
            react starter
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {onHome ? (
            <>
              <a href="#stack" className={cn(navLinkClass, "hidden sm:inline")}>
                Stack
              </a>
              <a
                href="#features"
                className={cn(navLinkClass, "hidden sm:inline")}
              >
                Features
              </a>
              <a
                href="#commands"
                className={cn(navLinkClass, "hidden md:inline")}
              >
                Commands
              </a>
              <Button
                asChild
                size="sm"
                className="ml-1 bg-ink text-paper hover:bg-ink-soft"
              >
                <Link to="/form">Try the form</Link>
              </Button>
            </>
          ) : (
            <Link to="/" className={navLinkClass}>
              Back to home
            </Link>
          )}
          {user ? (
            <>
              <Link
                to="/account"
                className={cn(navLinkClass, "hidden sm:inline")}
              >
                {user.name}
              </Link>
              <button
                type="button"
                className={cn(navLinkClass, "ml-1")}
                onClick={() => {
                  logout();
                  toast.success("Signed out.");
                  navigate("/", { replace: true });
                }}
              >
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className={cn(navLinkClass, "ml-1")}>
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-line/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <KeelMark className="size-6" />
          <span className="font-display font-semibold">keel</span>
          <span className="text-sm text-ink-muted">
            a React + TypeScript starter
          </span>
        </div>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
          <a
            href="https://vite.dev"
            target="_blank"
            rel="noreferrer"
            className={cn("rounded-sm hover:text-ink", focusRing)}
          >
            Vite
          </a>
          <a
            href="https://react.dev"
            target="_blank"
            rel="noreferrer"
            className={cn("rounded-sm hover:text-ink", focusRing)}
          >
            React
          </a>
          <a
            href="https://ui.shadcn.com"
            target="_blank"
            rel="noreferrer"
            className={cn("rounded-sm hover:text-ink", focusRing)}
          >
            shadcn/ui
          </a>
          <a
            href="https://biomejs.dev"
            target="_blank"
            rel="noreferrer"
            className={cn("rounded-sm hover:text-ink", focusRing)}
          >
            Biome
          </a>
        </nav>
      </div>
    </footer>
  );
}

function KeelMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="currentColor" />
      <path
        d="M10 8v16M10 16l8-8M10 16l8 8"
        fill="none"
        stroke="var(--color-paper)"
        strokeWidth="2.5"
        strokeLinecap="square"
      />
      <circle cx="23.5" cy="23.5" r="2" fill="var(--color-signal)" />
    </svg>
  );
}
