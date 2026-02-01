// src/App.tsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Signin from "./auth/Signin";
import Signup from "./auth/Signup";
import ForgotPassword from "./auth/ForgotPassword";
import ResetPassword from "./auth/ResetPassword";

import DashboardLayout from "./Layouts/DashboardLayout";
import { ProfileProvider } from "./Components/ProfileContext";
import LandingPage from './Pages/LandingPage'; // Path check kar lein
import AnimatedCursor from "./Components/AnimatedCursor";

const App: React.FC = () => {
  return (
    <ProfileProvider>
      <AnimatedCursor />
      <Routes>
        {/* Landing Page - Pehla route jo user dekhega */}
        <Route path="/" element={<LandingPage />} />

        {/* Auth routes */}
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* Dashboard */}
        <Route path="/dashboard/*" element={<DashboardLayout />} />

        {/* Fallback route - Agar galat URL ho toh signin par bhej dega */}
        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>
    </ProfileProvider>
  );
};

export default App;