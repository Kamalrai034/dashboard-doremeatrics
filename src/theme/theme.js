import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1890FF', // The bright blue used in buttons and active states
      light: '#E6F7FF',
      dark: '#0050B3',
    },
    secondary: {
      main: '#13C2C2', // Teal/Cyan colors often seen in dashboards
    },
    background: {
      default: '#F5F7FA', // The light grey background behind cards
      paper: '#FFFFFF',   // Pure white for the cards themselves
    },
    text: {
      primary: '#262626',   // Deep grey for headings
      secondary: '#8C8C8C', // Lighter grey for captions and labels
    },
    success: {
      main: '#52C41A', // Green for "95%" success rate
    },
    error: {
      main: '#FF4D4F', // Red for "5%" failure rate
    },
    divider: '#E8E8E8', // Subtle lines between sections
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
      fontSize: '1.5rem',
      letterSpacing: '-0.02em',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem',
    },
    caption: {
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
    },
  },
  shape: {
    borderRadius: 8, // Standardized corner rounding for all Papers/Buttons
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          border: '1px solid #E8E8E8',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // Prevents all-caps buttons (standard in modern UI)
          fontWeight: 600,
        },
      },
    },
  },
  breakpoints: {
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1440, // Match your design spec
  }},
});