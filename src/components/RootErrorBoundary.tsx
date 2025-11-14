import { Component } from "react";
import type { ReactNode } from "react";
import { Box, Typography, Button } from "@mui/material";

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
        <Box textAlign="center" mt={10}>
          <Typography variant="h4" color="error">
            Something went wrong 💥
          </Typography>
          <Typography mt={2}>{this.state.error?.message}</Typography>

          <Button
            variant="contained"
            sx={{ mt: 3 }}
            onClick={() => window.location.reload()}
          >
            Reload
          </Button>
        </Box>
      );
    }

    return this.props.children;
  }
}
