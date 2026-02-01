import React, { useEffect, useState } from "react";
import {
  Box, Container, Typography, Paper, TextField, Button,
  Avatar, IconButton, Card, Stack, Divider, Grid
} from "@mui/material";
import { 
  PhotoCamera, CheckCircle, Palette, 
  RocketLaunch, Person, Save 
} from "@mui/icons-material";
import axios from "../api/axios";
import { useProfile } from "../Components/ProfileContext";

interface Theme {
  id: string;
  name: string;
  description: string;
  primary: string;
  primaryBg: string;
  gradient: string;
  cardBg: string;
}

// Updated Themes to match FinTrack Branding
const themes: Theme[] = [
  { id: "fintrack-cyan", name: "FinTrack Cyan", description: "Professional", primary: "#06b6d4", primaryBg: "#0f172a", gradient: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)", cardBg: "rgba(15, 23, 42, 0.9)" },
  { id: "midnight-gold", name: "Midnight Gold", description: "Premium", primary: "#fbbf24", primaryBg: "#0f172a", gradient: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)", cardBg: "rgba(15, 23, 42, 0.9)" },
  { id: "emerald-dark", name: "Deep Emerald", description: "Growth", primary: "#10b981", primaryBg: "#0f172a", gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)", cardBg: "rgba(15, 23, 42, 0.9)" },
];

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.style.setProperty("--primary", theme.primary);
  root.style.setProperty("--primary-bg", theme.primaryBg);
  localStorage.setItem("crm-theme", theme.id);
};

const CRMSettings: React.FC = () => {
  const { user, setUser } = useProfile();
  const [fullName, setFullName] = useState("");
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [activeTheme, setActiveTheme] = useState("fintrack-cyan");

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setPreview(user.avatar || "");
    }
  }, [user]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("crm-theme");
    if (savedTheme) {
      setActiveTheme(savedTheme);
      const t = themes.find(t => t.id === savedTheme);
      if (t) applyTheme(t);
    }
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.[0]) return;
    const file = e.target.files[0];
    setProfileImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSaveProfile = async () => {
    const savedToken = localStorage.getItem("token");
    if (!savedToken) {
      alert("Session expired. Please login again.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("fullName", fullName);
      if (profileImage) {
        formData.append("profileImage", profileImage); 
      }

      const res = await axios.put("/api/profile/update", formData, {
        headers: { 
          "Authorization": `Bearer ${savedToken}`,
          "Content-Type": "multipart/form-data" 
        },
      });

      if (res.data.success) {
        setUser(res.data.user);
        alert("Profile updated successfully!");
      }
    } catch (err: any) {
      alert("Failed to update: " + (err.response?.data?.message || "Server Error"));
    }
  };

  const currentTheme = themes.find(t => t.id === activeTheme) || themes[0];

  return (
    <Box sx={{ 
      minHeight: "100vh", 
      py: 6,
      background: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.98)), 
                   url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2000')`,
      backgroundSize: 'cover',
      backgroundAttachment: 'fixed'
    }}>
      <Container maxWidth="md">
        
        {/* HEADER */}
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 5 }}>
          <Box sx={{ p: 1.5, borderRadius: 2, background: currentTheme.gradient, color: 'white', boxShadow: `0 0 20px ${currentTheme.primary}44` }}>
            <RocketLaunch />
          </Box>
          <Box>
            <Typography variant="h4" fontWeight={900} sx={{ color: '#fff', letterSpacing: '-1px' }}>Account Settings</Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8' }}>Customize your identity and app experience</Typography>
          </Box>
        </Stack>

        {/* 1. APPEARANCE (Theming) */}
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2, color: '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Palette fontSize="small" sx={{ color: currentTheme.primary }} /> Workspace Theme
        </Typography>
        
        <Grid container spacing={2} sx={{ mb: 6 }}>
          {themes.map(theme => (
            <Grid item xs={12} sm={4} key={theme.id}>
              <Card
                onClick={() => { setActiveTheme(theme.id); applyTheme(theme); }}
                sx={{
                  borderRadius: 4, cursor: "pointer",
                  backgroundColor: activeTheme === theme.id ? 'rgba(255,255,255,0.05)' : 'rgba(15, 23, 42, 0.6)',
                  border: activeTheme === theme.id ? `2px solid ${theme.primary}` : "2px solid rgba(255,255,255,0.1)",
                  transition: "all 0.3s ease", p: 2,
                  backdropFilter: 'blur(10px)',
                  '&:hover': { transform: 'translateY(-4px)', borderColor: theme.primary }
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box sx={{ width: 40, height: 40, borderRadius: 2, background: theme.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {activeTheme === theme.id && <CheckCircle sx={{ color: "white", fontSize: 20 }} />}
                  </Box>
                  <Box>
                    <Typography variant="body1" fontWeight={700} sx={{ color: '#fff' }}>{theme.name}</Typography>
                    <Typography variant="caption" sx={{ color: '#64748b' }}>{theme.description}</Typography>
                  </Box>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* 2. PROFILE FORM */}
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2, color: '#fff', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Person fontSize="small" sx={{ color: currentTheme.primary }} /> Personal Information
        </Typography>
        
        <Paper elevation={0} sx={{ 
          p: 4, 
          borderRadius: 6, 
          backgroundColor: 'rgba(15, 23, 42, 0.8)', 
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)'
        }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
              <Box sx={{ position: "relative", display: 'inline-block' }}>
                <Avatar 
                  src={preview || "/default-avatar.png"} 
                  sx={{ 
                    width: 140, height: 140, 
                    border: `4px solid ${currentTheme.primary}`, 
                    boxShadow: `0 0 30px ${currentTheme.primary}33`,
                    fontSize: '3rem' 
                  }}
                />
                <IconButton 
                  component="label"
                  sx={{ 
                    position: "absolute", bottom: 5, right: 5, 
                    bgcolor: currentTheme.primary, color: "white",
                    boxShadow: 4, "&:hover": { bgcolor: currentTheme.primary, filter: 'brightness(1.1)' }
                  }}
                >
                  <input hidden accept="image/*" type="file" onChange={handleImageChange} />
                  <PhotoCamera />
                </IconButton>
              </Box>
            </Grid>

            <Grid item xs={12} sm={8}>
              <Stack spacing={3}>
                <TextField
                  fullWidth label="Full Name" variant="outlined"
                  value={fullName} onChange={e => setFullName(e.target.value)}
                  sx={inputStyles}
                />
                <TextField
                  fullWidth label="Email Address (Linked)" variant="outlined" disabled
                  value={user?.email || ""}
                  sx={inputStyles}
                />
                <Button
                  fullWidth variant="contained"
                  startIcon={<Save />}
                  onClick={handleSaveProfile}
                  sx={{
                    borderRadius: 3, py: 1.8, fontWeight: 800, textTransform: 'none',
                    fontSize: '1rem',
                    background: currentTheme.gradient,
                    boxShadow: `0 10px 20px ${currentTheme.primary}44`,
                    "&:hover": { filter: 'brightness(1.1)', transform: 'scale(1.01)' },
                    transition: 'all 0.2s'
                  }}
                >
                  Save Changes
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

// Custom Styles for TextFields in Dark Mode
const inputStyles = {
  '& .MuiOutlinedInput-root': {
    color: '#fff',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: '12px',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
    '&:hover fieldset': { borderColor: 'var(--primary)' },
    '&.Mui-focused fieldset': { borderColor: 'var(--primary)' },
  },
  '& .MuiInputLabel-root': { color: '#94a3b8' },
  '& .MuiInputLabel-root.Mui-focused': { color: 'var(--primary)' },
};

export default CRMSettings;