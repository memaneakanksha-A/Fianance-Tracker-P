import  { useEffect, useState } from 'react';
import { Users, Target } from 'lucide-react';
import {Typography,Box} from '@mui/material';

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function AnalyticsPage() {
  const [themeColor, setThemeColor] = useState('#6366f1');
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    // Theme setup
    const savedTheme = localStorage.getItem("crm-theme") || "royal-indigo";
    document.documentElement.setAttribute("data-theme", savedTheme);
    const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
    if (primary) setThemeColor(primary);

    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
     const res = await fetch(`${import.meta.env.VITE_API_URL}/api/dashboard`, {
  headers: { Authorization: `Bearer ${token}` }
});

      const data = await res.json();
      if (res.ok) {
        setAnalyticsData(data);
      }
    } catch (err) {
      console.error("Analytics fetch error:", err);
    }
  };

  // Backend se aane wale data ko cards mein map karna
  const stats = [
    { label: 'Total Leads', val: analyticsData?.totalLeads || '0', icon: Users, color: 'var(--primary)', bg: 'var(--primary-bg)' },
    { label: 'New This Week', val: analyticsData?.newThisWeek || '0', icon: Target, color: 'var(--warning)', bg: '#FEF3C7' },
  ];

  const COLORS = ['var(--primary)', 'var(--success)', 'var(--warning)', 'var(--purple)', '#f43f5e'];

  return (
    <>
      <style>{`
        .container { min-height: 100vh; background-color: #ffffff; padding: 2rem; font-family: 'Inter', sans-serif; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .metrics-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 2rem; }
        .metric-card { background: white; padding: 1.5rem; border-radius: var(--radius); border: 1px solid var(--border); display: flex; justify-content: space-between; align-items: flex-start; box-shadow: var(--shadow-sm); }
        .metric-info p:first-child { font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin: 0; }
        .metric-info p:last-child { font-size: 1.75rem; font-weight: 700; color: var(--text-base); margin-top: 0.25rem; margin-bottom: 0; }
        .metric-icon { padding: 0.75rem; border-radius: 0.75rem; }
        .charts-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
        .chart-card { background: white; padding: 1.5rem; border-radius: var(--radius); border: 1px solid var(--border); min-height: 400px; display: flex; flex-direction: column; box-shadow: var(--shadow-sm); }
        .chart-title { font-size: 1.125rem; font-weight: 700; color: var(--text-base); margin-bottom: 1.5rem; }
      `}</style>

      <div className="container">
        <div className="header">
          <div>
            <Typography variant="h4" fontWeight={800}>
          Analytics & <span style={{color: 'var(--primary)'}}>Reports</span>
        </Typography>
             <p style={{ margin: "5px 0 0 0", color: "var(--text-muted)", fontSize: "14px" }}>Real-time performance metrics</p>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="metrics-grid">
          {stats.map((stat, i) => (
            <div key={i} className="metric-card">
              <div className="metric-info">
<Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', mb: 0.5 }}>
                  {stat.label}
                </Typography>               <Typography sx={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-base)' }}>
                  {stat.val}
                </Typography>
              </div>
              <div className="metric-icon" style={{ backgroundColor: stat.bg }}>
<Box sx={{ p: 1.5, backgroundColor: stat.bg, borderRadius: '12px', display: 'flex' }}>
                <stat.icon size={24} style={{ color: stat.color }} />
              </Box>              </div>
            </div>
          ))}
        </div>

        <div className="charts-row">
          {/* Monthly Growth Chart */}
          <div className="chart-card">
<Typography sx={{ fontSize: '1.125rem', fontWeight: 700, mb: 3 }}>Lead Acquisition Trend</Typography>            <div style={{ flex: 1 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData?.trendData || []}>
                  <defs>
                    <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={themeColor} stopOpacity={0.2} />
                      <stop offset="95%" stopColor={themeColor} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="leads" stroke={themeColor} strokeWidth={3} fill="url(#areaFill)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Source Pie Chart */}
          <div className="chart-card">
<Typography sx={{ fontSize: '1.125rem', fontWeight: 700, mb: 3 }}>Leads by Source</Typography>            <div style={{ flex: 1 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={analyticsData?.sourceData || []} 
                    innerRadius="65%" 
                    outerRadius="85%" 
                    dataKey="value" 
                    paddingAngle={5}
                  >
                    {(analyticsData?.sourceData || []).map((_: any, i: number) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sales Conversion Bar Chart */}
        {/* <div className="chart-card" style={{ minHeight: '350px' }}>
          <h3 className="chart-title">Conversions vs Acquisition</h3>
          <div style={{ flex: 1 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData?.trendData || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: 'var(--primary-bg)' }} />
                <Legend />
                <Bar dataKey="leads" fill="var(--primary)" radius={[4, 4, 0, 0]} name="Total Leads" />
                <Bar dataKey="conversions" fill="var(--success)" radius={[4, 4, 0, 0]} name="Converted" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div> */}
      </div>
    </>
  );
}