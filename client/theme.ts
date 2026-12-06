/* eslint-disable @typescript-eslint/naming-convention */
import { backdropClasses, ColorSystemOptions, createTheme } from "@mui/material";

export const parseColorScheme = (value: string | null | undefined) => value === "dark" ? "dark" : "light";

const palette = (mode: "light" | "dark"): ColorSystemOptions["palette"] => ({
  primary: { main: '#1b94d1' },
  secondary: mode === "light"
    ? { main: '#000000' }
    : { main: '#ffffff' },
});

const theme = createTheme({
  colorSchemes: {
    light: { palette: palette("light") },
    dark: { palette: palette("dark") },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: ({ palette }) => ({
        a: {
          color: palette.primary.main,
        },
      }),
    },
    MuiPaper: {
      variants: [
        {
          props: { variant: "acrylic" },
          style: ({ theme }) => ({
            backgroundColor: '#f8f9fe70',
            backdropFilter: 'blur(30px)',
            border: `1px solid ${theme.palette.divider}`,
          }),
        },
      ],
    },
    MuiDialog: {
      styleOverrides: {
        root: {
          [`& .${backdropClasses.root}`]: {
            backdropFilter: 'blur(10px)',
          },
        },
      },
    },
    MuiDialogTitle: {
      defaultProps: { variant: 'h4' },
      styleOverrides: {
        root: ({ theme }) => ({
          padding: '1.5rem',
          borderBottom: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiDialogActions: {
      styleOverrides: {
        root: ({ theme }) => ({
          padding: '1.5rem',
          borderTop: `1px solid ${theme.palette.divider}`,
        }),
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '1.5rem !important',
        },
      },
    },
    MuiContainer: {
      defaultProps: { maxWidth: "xl" },
    },
  },
  typography: {
    fontSize: 16,
    h1: { fontSize: 40, fontWeight: 700 },
    h2: { fontSize: 36, fontWeight: 700 },
    h3: { fontSize: 32, fontWeight: 700 },
    h4: { fontSize: 24, fontWeight: 700 },
    h5: { fontSize: 20, fontWeight: 700 },
    h6: { fontSize: 18, fontWeight: 600 },
    subtitle1: { fontSize: 16, fontWeight: 200 },
    body1: { fontSize: 16 },
    body2: { fontSize: 12, lineHeight: 1.5 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
});

export default theme;

declare module '@mui/material/styles' {
  // interface Palette {}
  // interface PaletteOptions {}
}


declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    acrylic: true;
  }
}

