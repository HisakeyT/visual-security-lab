import { AnalyticsConsent } from './AnalyticsConsent';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#38bdf8' },
    background: { default: '#0b1426', paper: '#142238' },
  },
  shape: { borderRadius: 12 },
});
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
      <AnalyticsConsent />
    </ThemeProvider>
  </StrictMode>,
);
