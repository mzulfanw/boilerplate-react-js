# React + TypeScript + Vite Boilerplate

> A modern, minimal boilerplate for building scalable React applications with TypeScript and Vite.

## 🚀 Features

- Fast development with Vite (HMR, instant reloads)
- TypeScript for type safety
- Tailwind CSS v4 as the styling base
- shadcn/ui (Radix primitives) components in `src/components/ui`
- React Hook Form wrappers built on shadcn primitives
- Auth pattern: demo login, protected route, token in axios, 401 handling
- Zod validation + TanStack Query mutation example
- Zustand persisted store example
- Toast feedback with Sonner
- Biome for linting, formatting, and import sorting
- Vitest + Testing Library for tests
- CI workflow (GitHub Actions) and a pre-commit hook
- Error boundaries, route-level code splitting, and a 404 page

## 📦 Getting Started

### Installation

```bash
pnpm install
```

Copy `.env.example` to `.env` and adjust the values:

```bash
cp .env.example .env
```

| Variable                | Required | Description                               |
| ----------------------- | -------- | ----------------------------------------- |
| `VITE_BACKEND_ENDPOINT` | yes      | Base URL for the API client               |
| `VITE_ENVIRONMENT`      | yes      | `development`, `staging`, or `production` |
| `VITE_API_TIMEOUT`      | no       | Request timeout in ms (default `8000`)    |

### Running the App

```bash
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 🗂️ Folder Structure

```
src/
	App.tsx                # Main App component
	main.tsx               # Entry point
	index.css              # Tailwind v4 entry + theme tokens
	router.tsx             # App routing (lazy routes + error boundary)
	assets/                # Static assets
	components/            # Reusable components
		RootErrorBoundary.tsx
		RouteErrorBoundary.tsx
		form/                # Form components (RHF, etc)
		landing/             # Landing page sections
		layout/              # Shared shell, error states, 404
		ui/                  # shadcn/ui primitives (Radix)
	features/              # Feature modules
		auth/                # /login demo, RequireAuth guard, auth store
		form/                # /form page: schema, api, store, page, tests
	lib/                   # Utilities (axios, logger, queryClient, cn, etc)
	config/                # Config for your project (env)
	test/                  # Vitest setup
public/                  # Static files
```

## 🧱 Adding a Feature

1. Create a folder under `src/features/<name>/`.
2. Put the Zod schema and types in `schema.ts`.
3. Put API calls using `httpClient` in `api.ts`.
4. Put the page component in `<Name>Page.tsx` and register the route in `src/router.tsx` with `lazy()`.

See `src/features/form/` for a complete example.

## 🔐 Auth

A lightweight auth pattern lives in `src/features/auth/`:

- `store.ts` — zustand store (persisted to `localStorage` as `keel-auth`) with `user` and `token`.
- `api.ts` — demo `loginRequest` (replace with `httpClient.post("/auth/login", values)`). Demo login: `demo@keel.dev` / `password123`.
- `RequireAuth.tsx` — redirects to `/login` when there is no token and returns to the original page after sign in.
- `LoginPage.tsx` and `AccountPage.tsx` — `/login` and the protected `/account` route.
- `src/lib/axios.ts` reads the token from the auth store for every request and logs out + redirects to `/login` on a `401` response.

Protect any route the same way:

```tsx
<Route
  path="/account"
  element={
    <RequireAuth>
      <AccountPage />
    </RequireAuth>
  }
/>;
```

## 🧾 Forms

Use `FormContainer` with react-hook-form and a Zod resolver, then drop in the fields:

```tsx
const form = useForm<Values>({
  resolver: zodResolver(schema),
  defaultValues,
});

<FormContainer<Values>
  formContext={form}
  onSuccess={(values) => mutate(values)}
>
  <RHFTextField<Values> name="name" label="Name" />
  <RHFSelect<Values> name="role" label="Role" options={options} />
  <RHFTextField<Values> name="note" label="Note" multiline />
</FormContainer>;
```

Available fields: `RHFTextField` (single line or `multiline`), `RHFSelect`, `RHFAutocomplete`, `RHFRadioGroup`, `RHFCheckbox`, `RHFSwitch`.

## 📜 Available Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Build for production
- `pnpm typecheck` — Type-check with `tsc -b`
- `pnpm test` — Run tests once (Vitest)
- `pnpm test:watch` — Run tests in watch mode
- `pnpm test:coverage` — Run tests with coverage
- `pnpm lint` — Check code with Biome (lint + format + import order)
- `pnpm lint:fix` — Apply Biome safe fixes
- `pnpm format` — Format code with Biome
- `pnpm preview` — Preview production build

## ✅ Quality Gates

- **CI** (`.github/workflows/ci.yml`): runs `lint`, `typecheck`, `test`, and `build` on push and pull request.
- **Pre-commit hook** (`.husky/pre-commit`): runs `lint` and `typecheck` before each commit.
- **Tests** live next to the code as `*.test.ts(x)`.

## 🛠️ Customization

- Add your own features in `src/features/`
- Extend components in `src/components/`
- Add more shadcn/ui components under `src/components/ui/`
- Customize design tokens (colors, radius, fonts) in `src/index.css` (`@theme`)
- Configure API clients in `src/lib/`

## 📚 Useful Links

- [Vite Documentation](https://vite.dev)
- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [TanStack Query Documentation](https://tanstack.com/query)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Biome](https://biomejs.dev)

---

Feel free to fork and customize it for your own projects!
