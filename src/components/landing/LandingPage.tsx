import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";

interface StackItem {
  tool: string;
  role: string;
  version: string;
}

const stack: StackItem[] = [
  { tool: "react", role: "UI library", version: "19" },
  { tool: "typescript", role: "Type safety", version: "7" },
  { tool: "vite", role: "Dev server & build", version: "8" },
  { tool: "tailwindcss", role: "Styling base", version: "4" },
  { tool: "shadcn/ui", role: "Accessible primitives", version: "Radix" },
  { tool: "react-router", role: "Routing & error boundaries", version: "8" },
  { tool: "tanstack-query", role: "Server state cache", version: "5" },
  { tool: "react-hook-form", role: "Form state", version: "7" },
  { tool: "zod", role: "Schema validation", version: "4" },
  { tool: "zustand", role: "Client state", version: "5" },
  { tool: "biome", role: "Lint & format", version: "2" },
];

interface Feature {
  title: string;
  body: ReactNode;
}

const features: Feature[] = [
  {
    title: "Validated environment",
    body: "Env vars are checked against a Zod schema at build time, so a typo fails fast instead of halfway through a page.",
  },
  {
    title: "A typed API client",
    body: "Axios with request and response interceptors, normalized errors, and logging behind a single facade.",
  },
  {
    title: "Cache with defaults",
    body: "TanStack Query configured with sane stale time, retries, and reconnect behavior. Tune it, don't assemble it.",
  },
  {
    title: "Forms that scale",
    body: "React Hook Form wrappers over accessible shadcn fields: text, select, combobox, checkbox, switch, and radio.",
  },
  {
    title: "Failures contained",
    body: "A root boundary plus a per-route error element keep one broken screen from taking down the whole app.",
  },
  {
    title: "Design tokens, dark-ready",
    body: "A Tailwind v4 theme driven by CSS variables. Change color, radius, and type in one place.",
  },
  {
    title: "Imports that stay short",
    body: (
      <>
        <code className="font-mono text-[0.85em] text-ink">@/</code> resolves to{" "}
        <code className="font-mono text-[0.85em] text-ink">src/</code> in both
        TypeScript and Vite. No deep relative paths.
      </>
    ),
  },
  {
    title: "One toolchain",
    body: "Biome handles linting, formatting, and import order. No ESLint and Prettier stack to keep in sync.",
  },
];

interface Command {
  cmd: string;
  note: string;
}

const commands: Command[] = [
  { cmd: "pnpm install", note: "install dependencies" },
  { cmd: "pnpm dev", note: "localhost:5173" },
  { cmd: "pnpm build", note: "type-check, then bundle" },
  { cmd: "pnpm lint", note: "biome check" },
];

interface TreeRow {
  label: string;
  connector: string;
  depth: number;
  note?: string;
}

const projectTree: TreeRow[] = [
  { label: "src/", connector: "", depth: 0 },
  { label: "components/", connector: "├─ ", depth: 1 },
  { label: "ui/", connector: "├─ ", depth: 2, note: "shadcn primitives" },
  { label: "form/", connector: "└─ ", depth: 2, note: "typed form fields" },
  { label: "config/env/", connector: "├─ ", depth: 1, note: "validated env" },
  { label: "lib/", connector: "├─ ", depth: 1, note: "api, query, logger" },
  { label: "router.tsx", connector: "├─ ", depth: 1, note: "routes" },
  { label: "index.css", connector: "└─ ", depth: 1, note: "design tokens" },
];

export function LandingPage() {
  return (
    <SiteShell>
      <Hero />
      <StackSection />
      <FeatureSection />
      <CommandSection />
    </SiteShell>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line/80"
    >
      <div
        aria-hidden="true"
        className="drafting-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pt-16 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-24">
        <div className="lg:col-span-7">
          <h1 className="reveal reveal-1 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            A React starter you won't outgrow.
          </h1>
          <p className="reveal reveal-2 mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Keel wires React 19, TypeScript 7, Vite 8, Tailwind CSS, and
            shadcn/ui into a foundation with routing, data fetching, forms, and
            validation already in place. Opinionated where it saves you time,
            plain and editable everywhere else.
          </p>
          <div className="reveal reveal-3 mt-9 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-11 rounded-md bg-ink px-6 text-base text-paper hover:bg-ink-soft"
            >
              <a href="#commands">Start building</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 rounded-md border-line bg-transparent px-6 text-base text-ink hover:bg-ink/5"
            >
              <a href="#stack">See what's inside</a>
            </Button>
          </div>
          <p className="reveal reveal-4 mt-6 text-sm text-ink-muted">
            No config to untangle. Delete the pieces you don't use.
          </p>
        </div>
        <div className="reveal reveal-2 lg:col-span-5">
          <ProjectPanel />
        </div>
      </div>
    </section>
  );
}

function ProjectPanel() {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="absolute -top-2 -left-2 font-mono text-line"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="absolute -right-2 -bottom-2 font-mono text-signal"
      >
        +
      </span>
      <figure className="border border-line bg-paper-deep/60">
        <figcaption className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="font-mono text-xs text-ink-muted">
            project structure
          </span>
          <span className="font-mono text-xs text-cobalt">src/</span>
        </figcaption>
        <div className="space-y-1.5 px-4 py-4 font-mono text-[13px] leading-6">
          {projectTree.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-4"
            >
              <span
                className="whitespace-pre text-ink-soft"
                style={{ paddingLeft: row.depth * 14 }}
              >
                <span className="text-line">{row.connector}</span>
                {row.label}
              </span>
              {row.note && (
                <span className="shrink-0 text-[11px] text-ink-muted">
                  {row.note}
                </span>
              )}
            </div>
          ))}
        </div>
      </figure>
    </div>
  );
}

function StackSection() {
  return (
    <section id="stack" className="border-b border-line/80">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            What's inside
          </h2>
          <p className="max-w-md text-ink-soft">
            Everything below is installed and configured. Swap any piece out
            without fighting the setup around it.
          </p>
        </div>
        <div className="overflow-x-auto border border-line">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-sm text-ink-muted">
                <th className="px-4 py-3 font-medium">Tool</th>
                <th className="px-4 py-3 font-medium">Role</th>
                <th className="px-4 py-3 text-right font-medium">Version</th>
              </tr>
            </thead>
            <tbody>
              {stack.map((item) => (
                <tr
                  key={item.tool}
                  className="border-b border-line/70 last:border-0"
                >
                  <td className="px-4 py-3 font-mono text-sm text-ink">
                    {item.tool}
                  </td>
                  <td className="px-4 py-3 text-sm text-ink-soft">
                    {item.role}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-sm text-ink-muted">
                    {item.version}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function FeatureSection() {
  return (
    <section id="features" className="border-b border-line/80">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Wired up, not just installed.
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          The parts talk to each other: validated config feeding the API client,
          cached queries feeding typed forms, and errors caught at the edges.
        </p>
        <div className="mt-10 grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="border-r border-b border-line p-6"
            >
              <h3 className="font-display text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommandSection() {
  return (
    <section id="commands" className="border-b border-line/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Three commands, that's it.
          </h2>
          <p className="mt-4 text-ink-soft">
            Install, develop, build. Linting and formatting run through the same
            tool.
          </p>
          <p className="mt-6 text-sm text-ink-muted">
            Copy the template, delete what you don't need, and start on your
            first screen.
          </p>
        </div>
        <div className="lg:col-span-7">
          <Terminal />
        </div>
      </div>
    </section>
  );
}

function Terminal() {
  return (
    <div className="overflow-hidden border border-line bg-ink text-paper">
      <div className="flex items-center justify-between border-b border-paper/10 px-4 py-2.5">
        <span className="font-mono text-xs text-paper/50">terminal</span>
        <span className="font-mono text-xs text-signal">sh</span>
      </div>
      <div className="space-y-3 px-5 py-5 font-mono text-[13px] leading-6">
        {commands.map((command) => (
          <div
            key={command.cmd}
            className="flex flex-wrap items-baseline gap-x-3"
          >
            <span className="text-paper/40">$</span>
            <span className="text-paper">{command.cmd}</span>
            <span className="text-paper/45"># {command.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
