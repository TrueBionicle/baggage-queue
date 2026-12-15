import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    background: { default: "#f5f7fb" },
    text: { primary: "#152b47" },
    primary: { main: "#0a61c5" },
  },
  typography: {
    fontFamily: "system-ui, sans-serif",
    h1: {
      fontSize: "clamp(1.5rem, 4vw, 2.25rem)",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.025em",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => ({
        "button, input, select": { font: "inherit" },
        ":focus-visible": {
          outline: `3px solid ${theme.palette.primary.main}`,
          outlineOffset: 3,
        },
      }),
    },
  },
});
