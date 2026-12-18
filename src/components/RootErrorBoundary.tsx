import type { ReactNode } from "react";
import { Component } from "react";
import { ErrorState } from "@/components/layout/ErrorState";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
  error?: Error;
}

export class RootErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: unknown) {
    console.error("GLOBAL ERROR", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorState
          title="Something went wrong"
          description={this.state.error?.message}
          action={
            <Button
              className="h-10 rounded-md bg-ink px-5 text-paper hover:bg-ink-soft"
              onClick={() => window.location.reload()}
            >
              Reload
            </Button>
          }
        />
      );
    }

    return this.props.children;
  }
}
