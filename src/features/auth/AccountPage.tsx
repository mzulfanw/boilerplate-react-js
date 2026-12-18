import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "./store";

export function AccountPage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-line/80">
        <div
          aria-hidden="true"
          className="drafting-grid pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,black,transparent_82%)]"
        />
        <div className="relative mx-auto max-w-3xl px-6 py-14 lg:py-20">
          <p className="font-mono text-xs text-cobalt">/account</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em]">
            Your account.
          </h1>
          <p className="mt-3 max-w-lg text-ink-soft">
            This page is protected by{" "}
            <code className="font-mono text-[0.85em] text-ink">
              RequireAuth
            </code>
            . Without a token, you are redirected to /login.
          </p>

          <div className="mt-8 border border-line bg-paper-deep/60">
            <div className="border-b border-line px-5 py-2.5">
              <span className="font-mono text-xs text-ink-muted">
                session user
              </span>
            </div>
            <div className="grid gap-4 p-5 sm:p-6">
              <dl className="grid gap-3 font-mono text-[13px]">
                <div className="flex justify-between gap-4 border-b border-line/70 pb-2">
                  <dt className="text-ink-muted">name</dt>
                  <dd className="text-ink">{user?.name ?? "—"}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line/70 pb-2">
                  <dt className="text-ink-muted">email</dt>
                  <dd className="text-ink">{user?.email ?? "—"}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-ink-muted">id</dt>
                  <dd className="text-ink">{user?.id ?? "—"}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  asChild
                  className="h-10 rounded-md bg-ink px-5 text-paper hover:bg-ink-soft"
                >
                  <Link to="/form">Open the form</Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    logout();
                    toast.success("Signed out.");
                    navigate("/", { replace: true });
                  }}
                  className="h-10 rounded-md border-line bg-transparent px-5 text-ink hover:bg-ink/5"
                >
                  Sign out
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
