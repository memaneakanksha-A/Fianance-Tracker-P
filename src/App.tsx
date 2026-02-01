import * as React from 'react';
import { Box, CssBaseline, Toolbar } from '@mui/material';

import NavBar from './Components/Navbar';
import Sidebar from './Components/Sidebar';

// Pages
import Dashboard from './Components/pages/Dashboard';
import LeadsManagement from './Components/pages/+-+--+


// --- Configuration ---
const drawerWidth = 240;
const LOGO_SRC = "https://example.com/unitree-logo.png";

// Routes mapping
const ROUTES = {
  '/dashboard': Dashboard,
  '/leads': LeadsManagement,
};

function App() {
  const [activeRoute, setActiveRoute] = React.useState('/dashboard');

  const handleRouteChange = (newRoute) => {
    if (ROUTES[newRoute]) {
      setActiveRoute(newRoute);
    }
  };

  const ActiveComponent = ROUTES[activeRoute];

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Top Navbar */}
      <NavBar
        appName="CRM Pro"
        logoSrc={LOGO_SRC}
        userName="Admin User"
        userEmail="aditya@unitreefinance.com.au"
        userInitials="AU"
      />

      {/* Sidebar */}
      <Sidebar
        activeRoute={activeRoute}
        onRouteChange={handleRouteChange}
        drawerWidth={drawerWidth}
      />

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${drawerWidth}px`,
          p: 3,
          minHeight: '100vh',
          backgroundColor: '#f8f8f8',
        }}
      >
        <Toolbar />
        {ActiveComponent && <ActiveComponent />}
      </Box>
    </Box>
  );
}

export default App;
