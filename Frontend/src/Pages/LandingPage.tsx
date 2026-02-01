// src/Pages/LandingPage.tsx
import React from 'react';
import { Box, Button, Container, Typography, AppBar, Toolbar, styled, Stack } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useNavigate } from 'react-router-dom';

// Colors based on your preferred dark-professional theme
const NAVY_DARK = '#0f172a';
const TEAL_ACCENT = '#06b6d4';
const GRADIENT_TEXT = 'linear-gradient(90deg, #ffffff 0%, #06b6d4 100%)';

const HeroOverlay = styled(Box)({
  minHeight: '100vh',
  width: '100%',
  // High-quality finance background with a dark overlay for readability
  background: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.95)), 
               url('https://images.unsplash.com/photo-1611974717483-36009a30ad6c?auto=format&fit=crop&q=80&w=2000')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  display: 'flex',
  alignItems: 'center',
});

const LogoIcon = styled(Box)({
  width: 40,
  height: 40,
  background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: '12px',
});

const GetStartedBtn = styled(Button)({
  background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
  color: '#ffffff',
  padding: '14px 40px',
  fontSize: '1.1rem',
  fontWeight: 700,
  borderRadius: '50px', // Capsule style like the image
  textTransform: 'none',
  boxShadow: '0 8px 20px rgba(6, 182, 212, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 25px rgba(6, 182, 212, 0.4)',
    filter: 'brightness(1.1)',
  }
});

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: '100vh', overflow: 'hidden' }}>
      {/* Navbar */}
      <AppBar position="fixed" elevation={0} sx={{ backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(12px)' }}>
        <Container maxWidth="lg">
          <Toolbar sx={{ justifyContent: 'space-between', height: 70 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <LogoIcon>
                <TrendingUpIcon sx={{ color: '#fff' }} />
              </LogoIcon>
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }}>
                FinTrack
              </Typography>
            </Box>
            
            <Button 
              onClick={() => navigate('/signin')}
              sx={{ 
                color: '#fff', 
                border: '1px solid rgba(255,255,255,0.3)', 
                borderRadius: '8px',
                px: 3,
                textTransform: 'none',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Log In
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Content */}
      <HeroOverlay>
        <Container maxWidth="md">
          <Stack spacing={4} alignItems="center" textAlign="center">
            
            {/* Small Badge */}
            <Box sx={{ 
              bgcolor: 'rgba(6, 182, 212, 0.15)', 
              color: TEAL_ACCENT, 
              px: 2, py: 0.5, 
              borderRadius: '20px',
              border: `1px solid ${TEAL_ACCENT}`,
              fontSize: '0.8rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}>
              🚀 SMART FINANCIAL CONTROL
            </Box>

            <Typography variant="h1" sx={{ 
              fontSize: { xs: '3rem', md: '4.8rem' }, 
              fontWeight: 900, 
              color: '#fff',
              lineHeight: 1.1,
              letterSpacing: '-2px'
            }}>
              Master Your Money.<br />
              <span style={{ 
                background: GRADIENT_TEXT,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Secure Your Future.
              </span>
            </Typography>
            
            <Typography variant="h6" sx={{ color: '#94a3b8', maxWidth: '650px', fontWeight: 400, opacity: 0.9 }}>
              Track. Budget. Grow. Join thousands of users who take control of their 
              personal finance journey with FinTrack.
            </Typography>

            <Stack direction="column" alignItems="center" spacing={2} sx={{ mt: 2 }}>
              <GetStartedBtn onClick={() => navigate('/signin')}>
                Start Investing in Yourself
              </GetStartedBtn>
              <Typography sx={{ color: '#64748b', fontSize: '0.85rem' }}>
                No credit card required. Instant access.
              </Typography>
            </Stack>
          </Stack>
        </Container>
      </HeroOverlay>
    </Box>
  );
};

export default LandingPage;