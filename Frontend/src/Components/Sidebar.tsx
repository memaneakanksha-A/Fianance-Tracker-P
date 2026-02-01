/* --- Sidebar.tsx --- */
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack
} from "@mui/material";
import {
  LayoutDashboard,
  Wallet,
  TrendingUp,
  ReceiptText,
  Settings,
  LogOut,
  ShieldCheck
} from "lucide-react";
import logo from "../assets/digiunixlogo.png";
import { useProfile } from "../Components/ProfileContext";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const [openLogout, setOpenLogout] = useState(false);
  const { user, setUser } = useProfile();

  if (!user) return null;

  const handleConfirmLogout = () => {
    localStorage.clear();
    setUser(null);
    setOpenLogout(false);
    navigate("/signin");
  };

  /* ===============================
      MODERN SIDEBAR STYLES
  ================================ */
  const sidebarStyle: React.CSSProperties = {
    width: "280px",
    height: "100vh",
    background: "rgba(15, 23, 42, 0.95)", // Deep Dark Glass
    backdropFilter: "blur(20px)",
    borderRight: "1px solid rgba(255, 255, 255, 0.08)",
    padding: "32px 20px",
    display: "flex",
    flexDirection: "column",
    position: "fixed",
    left: 0,
    top: 0,
    zIndex: 100,
  };

  const linkStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "14px 18px",
    borderRadius: "14px",
    color: "#94a3b8", // Muted Slate
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "15px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    marginBottom: "8px",
  };

  const activeLinkStyle: React.CSSProperties = {
    background: "var(--primary)", // Dynamic Primary
    color: "#ffffff",
    boxShadow: "0 10px 20px -5px rgba(6, 182, 212, 0.3)", // Glow effect
    transform: "translateX(4px)",
  };

  return (
    <>
      <aside style={sidebarStyle}>
        {/* BRAND LOGO SECTION */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 6, px: 1 }}>
          {/* <Box 
            sx={{ 
              width: 45, height: 45, borderRadius: "12px", 
              display: "flex", alignItems: "center", justifyContent: "center", 
              overflow: "hidden", backgroundColor: "#fff",
              boxShadow: "0 0 20px rgba(255,255,255,0.1)",
              border: "2px solid var(--primary)"
            }}
          >
            <img src={logo} alt="FinTrack" style={{ width: "80%", height: "80%", objectFit: "contain" }} />
          </Box> */}
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 900, color: "#fff", lineHeight: 1, letterSpacing: "-0.5px" }}>
              FinTrack
            </Typography>
            <Typography variant="caption" sx={{ color: "var(--primary)", fontWeight: 700, fontSize: "10px", textTransform: "uppercase" }}>
              AI Budgeting
            </Typography>
          </Box>
        </Box>

        {/* NAVIGATION LINKS */}
        <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, flex: 1 }}>
          {[
            { to: "/dashboard", label: " Budget Dashboard", icon: <LayoutDashboard size={20} />, exact: true },
            // { to: "/dashboard/leads", label: "Budgets", icon: <Wallet size={20} /> },
            // { to: "/dashboard/analytics", label: "Analytics", icon: <TrendingUp size={20} /> },
            { to: "/dashboard/sales-team", label: "Expenses", icon: <ReceiptText size={20} /> },
            { to: "/dashboard/settings", label: "Settings", icon: <Settings size={20} /> },
          ].map((item) => (
            <li key={item.label}>
              <NavLink
                to={item.to}
                end={item.exact}
                style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </Box>

        {/* BOTTOM USER SECTION */}
        <Box sx={{ mt: "auto", pt: 3, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <Box 
            sx={{ 
              display: "flex", alignItems: "center", gap: "12px", p: "12px", 
              bgcolor: "rgba(255,255,255,0.03)", borderRadius: "16px", mb: 2,
              border: "1px solid rgba(255,255,255,0.05)"
            }}
          >
            <Avatar 
              src={user?.avatar || ""} 
              sx={{ 
                width: 42, height: 42, 
                border: "2px solid var(--primary)",
                boxShadow: "0 0 10px rgba(6, 182, 212, 0.2)"
              }}
            >
              {user?.fullName?.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ overflow: "hidden" }}>
              <Typography variant="body2" sx={{ fontWeight: 800, color: "#fff" }} noWrap>
                {user.fullName}
              </Typography>
              <Typography variant="caption" sx={{ color: "#64748b", fontSize: "11px" }} noWrap display="block">
                {user.email}
              </Typography>
            </Box>
          </Box>

          <Button
            fullWidth
            onClick={() => setOpenLogout(true)}
            startIcon={<LogOut size={18} />}
            sx={{
              justifyContent: "center",
              color: "#f87171", // Soft Red
              textTransform: "none",
              fontWeight: 700,
              borderRadius: "12px",
              py: 1.5,
              fontSize: "14px",
              transition: "0.3s",
              "&:hover": { bgcolor: "rgba(248, 113, 113, 0.1)" },
            }}
          >
            Logout Session
          </Button>
        </Box>
      </aside>

      {/* MODERN LOGOUT DIALOG */}
      <Dialog 
        open={openLogout} 
        onClose={() => setOpenLogout(false)} 
        PaperProps={{ 
          sx: { 
            borderRadius: "24px", p: 2, width: "340px", 
            bgcolor: "#0f172a", border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff" 
          } 
        }}
      >
        <DialogTitle sx={{ textAlign: "center", fontWeight: 900, fontSize: "1.3rem" }}>
            Logout?
        </DialogTitle>
        <DialogContent sx={{ textAlign: "center" }}>
          <Typography variant="body2" sx={{ color: "#94a3b8" }}>
            Are you sure you want to end your session on FinTrack?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", gap: 1.5, pb: 3, px: 3 }}>
          <Button 
            onClick={() => setOpenLogout(false)} 
            sx={{ color: "#94a3b8", textTransform: "none", fontWeight: 600 }}
          >
            Stay
          </Button>
          <Button 
            onClick={handleConfirmLogout} 
            variant="contained" 
            sx={{ 
              bgcolor: "#ef4444", borderRadius: "10px", px: 3, 
              textTransform: "none", fontWeight: 700,
              "&:hover": { bgcolor: "#dc2626" }
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Sidebar;