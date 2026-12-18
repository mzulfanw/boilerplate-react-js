import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  FormContainer,
  RHFAutocomplete,
  RHFCheckbox,
  RHFRadioGroup,
  RHFSelect,
  RHFSwitch,
  RHFTextField,
} from "@/components/form";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";
import type { HttpError } from "@/lib/axios";
import { cn } from "@/lib/utils";
import { submitApplication } from "./api";
import {
  type ApplicationValues,
  applicationDefaults,
  applicationSchema,
  experiences,
  roles,
  teams,
} from "./schema";
import { useSubmissionStore } from "./store";

const fieldLabelClass = "font-mono text-xs text-ink-muted";

export function FormPage() {
  const lastSubmission = useSubmissionStore((s) => s.lastSubmission);
  const setLastSubmission = useSubmissionStore((s) => s.setLastSubmission);
  const clearLastSubmission = useSubmissionStore((s) => s.clearLastSubmission);

  const form = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: applicationDefaults,
  });

  const mutation = useMutation({
    mutationFn: submitApplication,
    onSuccess: (data, values) => {
      setLastSubmission(values);
      toast.success(`Application sent${data?.id ? ` (${data.id})` : ""}.`);
    },
    onError: (error: HttpError) => {
      toast.error(error?.message ?? "Could not submit the form.");
    },
  });

  return (
    <SiteShell>
      <section className="relative overflow-hidden border-b border-line/80">
        <div
          aria-hidden="true"
          className="drafting-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
        />
        <div className="relative mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <p className="font-mono text-xs text-cobalt">/form</p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Try the form stack.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            One form wired through zod, react-hook-form, react-query, and the
            shadcn wrappers. Every field validates on submit.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="border border-line bg-paper-deep/60 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
                <span className="font-mono text-xs text-ink-muted">
                  apply.tsx
                </span>
                <span className="font-mono text-xs text-cobalt">zod + rhf</span>
              </div>
              <div className="p-5 sm:p-7">
                <FormContainer<ApplicationValues>
                  formContext={form}
                  onSuccess={(values) => mutation.mutate(values)}
                >
                  <div className="grid gap-5">
                    {mutation.isError && (
                      <div
                        role="alert"
                        className="rounded-md border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                      >
                        {mutation.error?.message ??
                          "Could not submit the form."}
                      </div>
                    )}
                    <div className="grid gap-5 sm:grid-cols-2">
                      <RHFTextField<ApplicationValues>
                        name="name"
                        label="Full name"
                        placeholder="Ada Lovelace"
                      />
                      <RHFTextField<ApplicationValues>
                        name="email"
                        type="email"
                        label="Email"
                        placeholder="ada@example.com"
                      />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <RHFSelect<ApplicationValues>
                        name="role"
                        label="Role"
                        placeholder="Select a role"
                        options={roles}
                      />
                      <RHFAutocomplete<ApplicationValues>
                        name="team"
                        label="Team"
                        placeholder="Select a team"
                        searchPlaceholder="Search teams..."
                        options={teams}
                      />
                    </div>
                    <RHFRadioGroup<ApplicationValues>
                      name="experience"
                      label="Experience"
                      options={experiences}
                    />
                    <RHFTextField<ApplicationValues>
                      name="note"
                      label="Short note"
                      multiline
                      rows={3}
                      placeholder="Anything we should know?"
                      helperText="Optional, up to 280 characters."
                    />
                    <div className="grid gap-3 border-t border-line pt-5">
                      <RHFSwitch<ApplicationValues>
                        name="newsletter"
                        label="Send me product updates"
                      />
                      <RHFCheckbox<ApplicationValues>
                        name="terms"
                        label="I agree to the terms"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Button
                        type="submit"
                        disabled={mutation.isPending}
                        className="h-10 rounded-md bg-ink px-5 text-paper hover:bg-ink-soft"
                      >
                        {mutation.isPending ? "Submitting..." : "Submit"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          form.reset(applicationDefaults);
                          mutation.reset();
                          clearLastSubmission();
                        }}
                        className="h-10 rounded-md border-line bg-transparent px-5 text-ink hover:bg-ink/5"
                      >
                        Reset
                      </Button>
                    </div>
                  </div>
                </FormContainer>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="border border-line bg-paper-deep/40">
                <div className="border-b border-line px-5 py-2.5">
                  <span className="font-mono text-xs text-ink-muted">
                    {lastSubmission ? "last submission" : "live preview"}
                  </span>
                </div>
                <div className="px-5 py-5">
                  {lastSubmission ? (
                    <dl className="space-y-3 font-mono text-[13px]">
                      {Object.entries(lastSubmission).map(([key, value]) => (
                        <div
                          key={key}
                          className="flex items-baseline justify-between gap-4 border-b border-line/70 pb-2 last:border-0"
                        >
                          <dt className="text-ink-muted">{key}</dt>
                          <dd className="text-right text-ink">
                            {String(value || "—")}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="text-sm leading-relaxed text-ink-soft">
                      Fill in the form and submit it. The last submitted values
                      show up here and stay across page reloads, kept in a
                      zustand store.
                    </p>
                  )}
                </div>
              </div>
              <p className={cn(fieldLabelClass, "mt-4")}>
                Tip: submit with empty fields to see the error states.
              </p>
            </aside>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
