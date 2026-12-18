import { Link } from "react-router";
import { ErrorState } from "@/components/layout/ErrorState";
import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <SiteShell>
      <ErrorState
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
        action={
          <Button
            asChild
            className="h-10 rounded-md bg-ink px-5 text-paper hover:bg-ink-soft"
          >
            <Link to="/">Back to home</Link>
          </Button>
        }
      />
    </SiteShell>
  );
}
