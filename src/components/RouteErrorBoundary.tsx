import { isRouteErrorResponse, useRouteError } from "react-router";
import { Box, Typography } from "@mui/material";

export function RouteErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h5" color="error">
          Route Error: {error.status}
        </Typography>
        <Typography>{error.statusText}</Typography>
      </Box>
    );
  }

  return (
    <Box textAlign="center" mt={10}>
      <Typography variant="h5" color="error">
        Unexpected Error
      </Typography>
      <Typography>{(error as Error).message}</Typography>
    </Box>
  );
}
