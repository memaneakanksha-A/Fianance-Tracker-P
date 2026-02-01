// DashboardLayout.tsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import LeadsPage from "../Pages/Leads";
import AnalyticsPage from "../Pages/Analytics";
import SalesTeamPage from "../Pages/SalesTeamPage";
import SettingsPage from "../Pages/Settings";

const DashboardLayout: React.FC = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <main style={{ 
        flex: 1, 
        marginLeft: "270px", 
        backgroundColor: "#f8fafc", 
        minHeight: "100vh" 
      }}>
        <Routes>
          <Route index element={<LeadsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          
          {/* YAHAN CHANGE KIYA HAI: :id add kiya hai */}
          <Route path="sales-team/:id" element={<SalesTeamPage />} />
          
          <Route path="settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default DashboardLayout;