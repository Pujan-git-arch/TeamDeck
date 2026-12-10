import AppRoutes from './app/router';
import NAVIGATION from './app/navigation';

import { ReactRouterAppProvider } from '@toolpad/core/react-router';
import { Box } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';

import lightLogo from './assets/teamdeck-logo-light.svg';
import darkLogo from './assets/teamdeck-logo-dark.svg';

function TeamDeckLogo() {
  const { mode, systemMode } = useColorScheme();

  const activeMode = mode === 'system' ? systemMode : mode;
  const logo = activeMode === 'dark' ? darkLogo : lightLogo;

  return (
    <Box
      component="img"
      src={logo}
      alt="TeamDeck"
      sx={{
        height: 50,
        width: 'auto' ,
        maxWidth: '100%',
        objectFit: 'contain',
      }}
    />
  );
}

const BRANDING = {
  title: '',
  homeUrl: '/dashboard',
  logo: <TeamDeckLogo />,
};

function App() {
  return (
    <ReactRouterAppProvider
      navigation={NAVIGATION}
      branding={BRANDING}
    >
      <AppRoutes />
    </ReactRouterAppProvider>
  );
}

export default App;