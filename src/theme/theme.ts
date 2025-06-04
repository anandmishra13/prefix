import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#005f73",
    },
    secondary: {
      main: "#94d2bd",
    },
    background: {
      default: "#fdfcdc",
    },
    text: {
      primary: "#0a0908",
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          zIndex: 1201, // above drawer
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          width: 240,
        },
      },
    },
  },
});

export default theme;
