# React + TypeScript + Vite Boilerplate

> A modern, minimal boilerplate for building scalable React applications with TypeScript and Vite.

## 🚀 Features

- Fast development with Vite (HMR, instant reloads)
- TypeScript for type safety
- ESLint for code quality
- Modular folder structure
- Ready for production customization
- Example error boundaries and form components

## 📦 Getting Started

### Installation

```bash
pnpm install
# or
npm install
# or
yarn install
```

### Running the App

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 🗂️ Folder Structure

```
src/
	App.tsx                # Main App component
	main.tsx               # Entry point
	router.tsx             # App routing
	assets/                # Static assets
	components/            # Reusable components
		RootErrorBoundary.tsx
		RouteErrorBoundary.tsx
		form/                # Form components (RHF, etc)
	features/              # Feature modules
	lib/                   # Utilities (axios, logger, queryClient, etc)
	providers/             # Context providers (ThemeProvider, etc)
	config/				   # Config for your project (themes)
public/                  # Static files
```

## 📜 Available Scripts

- `pnpm dev` — Start development server
- `pnpm build` — Build for production
- `pnpm preview` — Preview production build

## 🧹 Code Quality & Linting

ESLint is pre-configured. For production, enable type-aware lint rules and consider adding React-specific plugins:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      reactX.configs["recommended-typescript"],
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```

See the [official documentation](https://react.dev/learn/react-compiler/installation) for enabling the React Compiler.

## 🛠️ Customization

- Add your own features in `src/features/`
- Extend components in `src/components/`
- Update theme/context in `src/providers/`
- Configure API clients in `src/lib/`

## 📚 Useful Links

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ESLint](https://eslint.org/)

---

Feel free to fork and customize for your own projects!
