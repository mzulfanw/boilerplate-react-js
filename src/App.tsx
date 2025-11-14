import env from "./config/env";

export default function App() {
  console.log(env.VITE_ENVIRONMENT);
  return <div>here</div>;
}
