import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Container,
  styled,
  keyframes,
} from "@mui/material";
import { MailOutline } from "@mui/icons-material";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { Link } from "react-router-dom";
import axios from "axios";

const API = `${import.meta.env.VITE_API_URL}/api/auth`;

// Keyframe animations
const shimmer = keyframes`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
`;

// Styled Components
const StyledPaper = styled(Paper)({
  padding: '24px 20px',
  borderRadius: '18px',
  backgroundColor: 'rgba(15, 23, 42, 0.98)',
  backdropFilter: 'blur(20px)',
  border: '2px solid rgba(6, 182, 212, 0.25)',
  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5), 0 0 100px rgba(6, 182, 212, 0.1)',
  color: '#ffffff',
  position: 'relative',
  overflow: 'hidden',
  maxWidth: '340px',
  margin: '0 auto',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '3px',
    background: 'linear-gradient(90deg, #06b6d4 0%, #3b82f6 50%, #06b6d4 100%)',
    backgroundSize: '200% 100%',
    animation: `${shimmer} 3s linear infinite`,
  },
});

const CustomTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    color: '#ffffff',
    borderRadius: '10px',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    transition: 'all 0.3s ease',
    fontSize: '13px',
    '& input': {
      padding: '10px 12px',
    },
    '& fieldset': { 
      borderColor: 'rgba(6, 182, 212, 0.4)',
      borderWidth: '2px',
    },
    '&:hover': {
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      '& fieldset': { borderColor: 'rgba(6, 182, 212, 0.6)' },
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(15, 23, 42, 1)',
      boxShadow: '0 0 0 3px rgba(6, 182, 212, 0.15)',
      '& fieldset': { 
        borderColor: '#06b6d4',
        borderWidth: '2px',
      },
    },
  },
  '& .MuiInputLabel-root': { 
    color: '#06b6d4',
    fontWeight: 600,
    fontSize: '12px',
  },
  '& .MuiInputLabel-root.Mui-focused': { 
    color: '#06b6d4',
    fontWeight: 700,
  },
  '& .MuiInputLabel-root.MuiInputLabel-shrink': {
    color: '#06b6d4',
  },
  marginBottom: '12px',
});

const MessageBox = styled(Box)({
  padding: '8px',
  marginBottom: '12px',
  borderRadius: '8px',
  backgroundColor: 'rgba(6, 182, 212, 0.1)',
  border: '2px solid rgba(6, 182, 212, 0.3)',
});

const ErrorBox = styled(Box)({
  padding: '8px',
  marginBottom: '12px',
  borderRadius: '8px',
  backgroundColor: 'rgba(239, 68, 68, 0.1)',
  border: '2px solid rgba(239, 68, 68, 0.3)',
  animation: `${shake} 0.4s ease-in-out`,
});

const BackgroundBlob = styled(Box)(({ delay }) => ({
  position: 'absolute',
  width: '384px',
  height: '384px',
  borderRadius: '50%',
  filter: 'blur(80px)',
  animation: `${pulse} 4s ease-in-out infinite`,
  animationDelay: delay || '0s',
  pointerEvents: 'none',
}));

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (value) => {
    if (!value.trim()) {
      return "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      return "Please enter a valid email address";
    }
    return "";
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (emailError) {
      setEmailError("");
    }
    setError("");
    setMessage("");
  };

  const handleEmailBlur = () => {
    const errorMsg = validateEmail(email);
    setEmailError(errorMsg);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    // Validate email
    const errorMsg = validateEmail(email);
    if (errorMsg) {
      setEmailError(errorMsg);
      setError("Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API}/forgot-password`, { email });
      setMessage(res.data.message || "Reset link sent to your email");
      setEmail(""); // Clear email after success
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.96)), 
                     url('https://images.unsplash.com/photo-1611974717483-36009a30ad6c?auto=format&fit=crop&q=80&w=2000')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        px: 2,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background blobs */}
      <BackgroundBlob sx={{ top: '25%', left: '25%', backgroundColor: 'rgba(6, 182, 212, 0.1)' }} />
      <BackgroundBlob sx={{ bottom: '25%', right: '25%', backgroundColor: 'rgba(59, 130, 246, 0.1)' }} delay="1s" />

      <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 10, maxWidth: '380px !important' }}>
        <StyledPaper elevation={0}>
          {/* Logo Section */}
          <Box display="flex" alignItems="center" justifyContent="center" mb={2} gap={1.5}>
            <Box sx={{ 
              width: 40, 
              height: 40, 
              background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
              borderRadius: '10px',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(6, 182, 212, 0.5)',
              transition: 'transform 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05) rotate(5deg)',
              }
            }}>
              <TrendingUpIcon sx={{ color: '#fff', fontSize: 22 }} />
            </Box>
            <Typography variant="h5" sx={{ 
              fontWeight: 900, 
              background: 'linear-gradient(135deg, #ffffff 0%, #e0f2fe 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.5px',
              fontSize: '1.5rem',
            }}>
              FinTrack
            </Typography>
          </Box>

          <Typography variant="body2" align="center" sx={{ color: "#94a3b8", mb: 2.5, fontWeight: 500, fontSize: '0.813rem' }}>
            Don't worry! Enter your email and we'll send you a reset link.
          </Typography>

          {message && (
            <MessageBox>
              <Typography variant="body2" align="center" sx={{ fontWeight: 600, fontSize: '0.75rem', color: '#06b6d4' }}>
                {message}
              </Typography>
            </MessageBox>
          )}

          {error && (
            <ErrorBox>
              <Typography color="error" variant="body2" align="center" sx={{ fontWeight: 600, fontSize: '0.75rem' }}>
                {error}
              </Typography>
            </ErrorBox>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <CustomTextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={handleEmailChange}
              onBlur={handleEmailBlur}
              placeholder="you@example.com"
              required
              error={!!emailError}
              helperText={emailError}
              sx={{
                '& .MuiFormHelperText-root': {
                  color: '#ef4444',
                  fontSize: '0.7rem',
                  marginLeft: '4px',
                  marginTop: '4px',
                }
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              startIcon={!loading && <MailOutline fontSize="small" />}
              sx={{
                mt: 1,
                py: 1.4,
                borderRadius: "10px",
                fontWeight: 700,
                textTransform: "none",
                fontSize: "0.875rem",
                background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                boxShadow: '0 6px 20px rgba(6, 182, 212, 0.4)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                "&:hover": { 
                  transform: 'translateY(-2px)',
                  boxShadow: '0 10px 28px rgba(6, 182, 212, 0.5)',
                  background: 'linear-gradient(135deg, #0891b2 0%, #06b6d4 100%)',
                },
                "&:active": {
                  transform: 'translateY(0)',
                },
                "&:disabled": {
                  background: 'rgba(6, 182, 212, 0.3)',
                  color: 'rgba(255, 255, 255, 0.5)',
                },
              }}
            >
              {loading ? "Sending link..." : "Send Reset Link"}
            </Button>
          </Box>

          <Typography variant="body2" align="center" mt={2.5} sx={{ color: "#94a3b8", fontWeight: 500, fontSize: '0.75rem' }}>
            Remembered your password?{" "}
            <Link 
              to="/signin" 
              style={{ 
                color: "#06b6d4", 
                fontWeight: 700, 
                textDecoration: "none",
              }}
            >
              Sign In
            </Link>
          </Typography>
        </StyledPaper>
        
        <Box textAlign="center" mt={2}>
          <Link 
            to="/" 
            style={{ 
              color: '#94a3b8', 
              fontSize: '12px', 
              textDecoration: 'none',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            ← Back to Home
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default ForgotPassword;