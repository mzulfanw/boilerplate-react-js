import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router";
import { toast } from "sonner";
import { FormContainer, RHFTextField } from "@/components/form";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import { DEMO_EMAIL, DEMO_PASSWORD, loginRequest } from "./api";
import { type LoginValues, loginDefaults, loginSchema } from "./schema";
import { useAuthStore } from "./store";

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = useAuthStore((state) => state.token);
  const login = useAuthStore((state) => state.login);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefaults,
  });

  const mutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      login(data.user, data.token);
      toast.success("Signed in.");
      const from = (location.state as { from?: { pathname?: string } } | null)
        ?.from?.pathname;
      navigate(from ?? "/account", { replace: true });
    },
  });

  if (token) {
    return <Navigate to="/account" replace />;
  }

  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-line/80">
        <div
          aria-hidden="true"
          className="drafting-grid pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,black,transparent_82%)]"
        />
        <div className="relative mx-auto max-w-md px-6 py-14 lg:py-20">
          <p className="font-mono text-xs text-cobalt">/login</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em]">
            Sign in.
          </h1>
          <p className="mt-3 text-ink-soft">
            Demo auth pattern. Protected routes redirect here when there is no
            token.
          </p>

          <div className="mt-8 border border-line bg-paper-deep/60">
            <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
              <span className="font-mono text-xs text-ink-muted">
                login.tsx
              </span>
              <span className="font-mono text-xs text-cobalt">demo</span>
            </div>
            <div className="p-5 sm:p-6">
              <FormContainer<LoginValues>
                formContext={form}
                onSuccess={(values) => mutation.mutate(values)}
              >
                <div className="grid gap-4">
                  {mutation.isError && (
                    <div
                      role="alert"
                      className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                    >
                      {mutation.error?.message}
                    </div>
                  )}
                  <RHFTextField<LoginValues>
                    name="email"
                    type="email"
                    label="Email"
                    placeholder={DEMO_EMAIL}
                  />
                  <RHFTextField<LoginValues>
                    name="password"
                    type="password"
                    label="Password"
                    placeholder="••••••••"
                  />
                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    className="mt-1 h-10 rounded-md bg-ink px-5 text-paper hover:bg-ink-soft"
                  >
                    {mutation.isPending ? "Signing in..." : "Sign in"}
                  </Button>
                </div>
              </FormContainer>
              <p className="mt-4 font-mono text-xs text-ink-muted">
                Demo: {DEMO_EMAIL} / {DEMO_PASSWORD}
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
