import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  Container,
  styled,
  keyframes,
} from "@mui/material";
import { Visibility, VisibilityOff, PersonAdd } from "@mui/icons-material";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { Link, useNavigate } from "react-router-dom";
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

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: "" });
    }
    setError("");
  };

  const validateField = (name, value) => {
    let errorMsg = "";

    switch (name) {
      case "fullName":
        if (!value.trim()) {
          errorMsg = "Full name is required";
        } else if (value.trim().length < 2) {
          errorMsg = "Name must be at least 2 characters";
        } else if (!/^[a-zA-Z\s]+$/.test(value)) {
          errorMsg = "Name can only contain letters";
        }
        break;

      case "email":
        if (!value.trim()) {
          errorMsg = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          errorMsg = "Please enter a valid email address";
        }
        break;

      case "password":
        if (!value) {
          errorMsg = "Password is required";
        } else if (value.length < 6) {
          errorMsg = "Password must be at least 6 characters";
        } else if (!/(?=.*[a-z])/.test(value)) {
          errorMsg = "Password must contain at least one lowercase letter";
        } else if (!/(?=.*[A-Z])/.test(value)) {
          errorMsg = "Password must contain at least one uppercase letter";
        } else if (!/(?=.*\d)/.test(value)) {
          errorMsg = "Password must contain at least one number";
        }
        break;

      case "confirmPassword":
        if (!value) {
          errorMsg = "Please confirm your password";
        } else if (value !== formData.password) {
          errorMsg = "Passwords do not match";
        }
        break;
    }

    return errorMsg;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const errorMsg = validateField(name, value);
    setFieldErrors({ ...fieldErrors, [name]: errorMsg });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate all fields
    const errors = {
      fullName: validateField("fullName", formData.fullName),
      email: validateField("email", formData.email),
      password: validateField("password", formData.password),
      confirmPassword: validateField("confirmPassword", formData.confirmPassword),
    };

    setFieldErrors(errors);

    // Check if there are any errors
    if (Object.values(errors).some((err) => err !== "")) {
      setError("Please fix all errors before submitting");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API}/signup`, {
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      });

      alert(res.data.message || "Signup successful");
      navigate("/signin");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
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
            Start your journey to financial freedom.
          </Typography>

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
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="John Doe"
              required
              error={!!fieldErrors.fullName}
              helperText={fieldErrors.fullName}
              sx={{
                '& .MuiFormHelperText-root': {
                  color: '#ef4444',
                  fontSize: '0.7rem',
                  marginLeft: '4px',
                  marginTop: '4px',
                }
              }}
            />

            <CustomTextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="you@example.com"
              required
              error={!!fieldErrors.email}
              helperText={fieldErrors.email}
              sx={{
                '& .MuiFormHelperText-root': {
                  color: '#ef4444',
                  fontSize: '0.7rem',
                  marginLeft: '4px',
                  marginTop: '4px',
                }
              }}
            />
            
            <CustomTextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="••••••••"
              required
              error={!!fieldErrors.password}
              helperText={fieldErrors.password}
              sx={{
                '& .MuiFormHelperText-root': {
                  color: '#ef4444',
                  fontSize: '0.7rem',
                  marginLeft: '4px',
                  marginTop: '4px',
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton 
                      onClick={() => setShowPassword(!showPassword)} 
                      edge="end" 
                      sx={{ color: '#94a3b8', '&:hover': { color: '#06b6d4' } }}
                    >
                      {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <CustomTextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="••••••••"
              required
              error={!!fieldErrors.confirmPassword}
              helperText={fieldErrors.confirmPassword}
              sx={{
                '& .MuiFormHelperText-root': {
                  color: '#ef4444',
                  fontSize: '0.7rem',
                  marginLeft: '4px',
                  marginTop: '4px',
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton 
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                      edge="end" 
                      sx={{ color: '#94a3b8', '&:hover': { color: '#06b6d4' } }}
                    >
                      {showConfirmPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              startIcon={!loading && <PersonAdd fontSize="small" />}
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
              {loading ? "Creating..." : "Create Account"}
            </Button>
          </Box>

          <Typography variant="body2" align="center" mt={2.5} sx={{ color: "#94a3b8", fontWeight: 500, fontSize: '0.75rem' }}>
            Already have an account?{" "}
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

export default Signup;