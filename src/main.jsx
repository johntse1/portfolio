import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import '@fontsource-variable/inter';
import App from './App.jsx';

const theme = createTheme({
  palette: {
    primary: { main: '#000000' },
    text: { primary: '#000000', secondary: '#545454' },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Inter Variable", system-ui, sans-serif',
    h1: { fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.03em', fontSize: 'clamp(2.5rem, 5.5vw, 3.5rem)' },
    h2: { fontWeight: 700, letterSpacing: '-0.02em', fontSize: '2.25rem' },
    h3: { fontWeight: 700, fontSize: '1.25rem', lineHeight: 1.35 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1rem' },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { padding: '12px 20px' } } },
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        // Hide the blinking text cursor on page text; selecting and copying still work.
        body: { caretColor: 'transparent' },
        'input, textarea, [contenteditable="true"]': { caretColor: 'auto' },
      },
    },
  },
});

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>,
);
