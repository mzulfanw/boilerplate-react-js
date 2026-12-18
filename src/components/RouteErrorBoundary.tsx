import { isRouteErrorResponse, useRouteError } from "react-router";
import { ErrorState } from "@/components/layout/ErrorState";
import { Button } from "@/components/ui/button";

export function RouteErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <ErrorState
        title={`Route error: ${error.status}`}
        description={error.statusText || error.data || "Unexpected response."}
        action={
          <Button
            asChild
            className="h-10 rounded-md bg-ink px-5 text-paper hover:bg-ink-soft"
          >
            <a href="/">Back to home</a>
          </Button>
        }
      />
    );
  }

  return (
    <ErrorState
      title="Unexpected error"
      description={(error as Error)?.message ?? "Unknown error."}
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
