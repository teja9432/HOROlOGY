import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0A0A0F', // Obsidian background
      paper: '#111118',   // Dark card surface
    },
    primary: {
      main: '#C9A84C',    // Champagne gold
      light: '#e0be65',
      dark: '#a88636',
      contrastText: '#0A0A0F',
    },
    secondary: {
      main: '#A8B2C1',    // Cool silver
      light: '#ccd5e2',
      dark: '#7c8a9e',
      contrastText: '#0A0A0F',
    },
    text: {
      primary: '#F8F6F0',   // Pure white for headings
      secondary: '#A8B2C1', // Cool silver for body
    },
    divider: 'rgba(201, 168, 76, 0.15)', // Gold tinted thin divider
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '0.08em',
      color: '#F8F6F0',
    },
    h2: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '0.06em',
      color: '#F8F6F0',
    },
    h3: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '0.04em',
      color: '#F8F6F0',
    },
    h4: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '0.04em',
      color: '#F8F6F0',
    },
    h5: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 300,
      letterSpacing: '0.02em',
      color: '#F8F6F0',
    },
    h6: {
      fontFamily: '"Cormorant Garamond", serif',
      fontWeight: 400,
      letterSpacing: '0.02em',
      color: '#F8F6F0',
    },
    body1: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 300,
      lineHeight: 1.7,
      color: '#A8B2C1',
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 300,
      lineHeight: 1.6,
      color: '#A8B2C1',
    },
    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 400,
      letterSpacing: '0.15em',
    },
    caption: {
      fontFamily: '"Space Mono", monospace',
      letterSpacing: '0.05em',
    },
    overline: {
      fontFamily: '"Space Mono", monospace',
      letterSpacing: '0.15em',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0, // Sharp corners for luxury branding
          textTransform: 'uppercase',
          padding: '12px 28px',
          transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
          borderWidth: '1px',
          borderColor: 'rgba(201, 168, 76, 0.3)',
          '&:hover': {
            borderColor: '#C9A84C',
            backgroundColor: 'rgba(201, 168, 76, 0.05)',
            boxShadow: '0 0 15px rgba(201, 168, 76, 0.2)',
          },
        },
        contained: {
          backgroundColor: '#C9A84C',
          color: '#0A0A0F',
          '&:hover': {
            backgroundColor: '#e0be65',
            boxShadow: '0 0 20px rgba(201, 168, 76, 0.4)',
          },
        },
        outlined: {
          backgroundColor: 'transparent',
          color: '#C9A84C',
          borderColor: '#C9A84C',
          '&:hover': {
            borderColor: '#e0be65',
            color: '#e0be65',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: '#111118',
          border: '1px solid rgba(201, 168, 76, 0.1)',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          '&:hover': {
            borderColor: 'rgba(201, 168, 76, 0.4)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(201, 168, 76, 0.05)',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 0,
            '& fieldset': {
              borderColor: 'rgba(201, 168, 76, 0.2)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(201, 168, 76, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#C9A84C',
            },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          '& fieldset': {
            borderColor: 'rgba(201, 168, 76, 0.2)',
          },
          '&:hover fieldset': {
            borderColor: 'rgba(201, 168, 76, 0.5)',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#C9A84C',
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#0A0A0F',
          borderLeft: '1px solid rgba(201, 168, 76, 0.15)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#0A0A0F',
          borderRadius: 0,
          border: '1px solid rgba(201, 168, 76, 0.2)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(201, 168, 76, 0.1)',
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: '#C9A84C',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'uppercase',
          fontFamily: '"Inter", sans-serif',
          letterSpacing: '0.1em',
          '&.Mui-selected': {
            color: '#C9A84C',
          },
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#0A0A0F',
          color: '#F8F6F0',
          scrollbarColor: '#C9A84C #0A0A0F',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: '#0A0A0F',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#C9A84C',
            borderRadius: '4px',
          },
        },
      },
    },
  },
});
