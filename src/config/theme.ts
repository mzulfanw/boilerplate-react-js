import { createTheme } from "@mui/material";

// Centralized theme configuration
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    error: {
      main: "#d32f2f",
    },
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
});

export default theme;
