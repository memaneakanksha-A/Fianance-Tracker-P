import { useEffect, useState } from 'react';
import {
  Users,
  TrendingUp,
  MoreHorizontal,
  Layers,
  Briefcase
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { Typography, Box, Card, IconButton } from '@mui/material';

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [teamStats, setTeamStats] = useState<any>({
    totalTeams: 0,
    totalMembers: 0,
    totalTarget: 0,
    deptTargetData: [],
    teamMemberDistribution: []
  });

  const token = localStorage.getItem("token");
  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetchDashboardMetrics();
    fetchTeamAnalytics();
  }, []);

  /* ================= DASHBOARD DATA ================= */
  const fetchDashboardMetrics = async () => {
    try {
      const res = await fetch(`${API}/api/dashboard`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const result = await res.json();
      if (res.ok) setDashboardData(result);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  /* ================= SALES TEAM ANALYTICS ================= */
  const fetchTeamAnalytics = async () => {
    try {
      const res = await fetch(`${API}/api/sales-teams/dashboard`);
      const result = await res.json();

      if (res.ok) {
        // Department wise target
        const deptMap: any = {};
        const memberPie: any[] = [];

        result.teams.forEach((team: any) => {
          const dept = team.department || "Other";
          if (!deptMap[dept]) deptMap[dept] = 0;

          deptMap[dept] += team.members.reduce(
            (sum: number, m: any) => sum + (m.target || 0),
            0
          );

          memberPie.push({
            name: team.teamName,
            value: team.members.length
          });
        });

        setTeamStats({
          totalTeams: result.totalTeams,
          totalMembers: result.totalMembers,
          totalTarget: result.totalTarget,
          deptTargetData: Object.keys(deptMap).map(d => ({
            dept: d,
            target: deptMap[d]
          })),
          teamMemberDistribution: memberPie
        });
      }
    } catch (err) {
      console.error("Team stats error:", err);
    }
  };

  /* ================= TOP METRICS ================= */
  const stats = [
    {
      label: 'Total Leads',
      val: dashboardData?.totalLeads || 0,
      icon: Users,
      color: '#6366f1',
      trend: '+12%'
    },
    {
      label: 'Total Squads',
      val: teamStats.totalTeams,
      icon: Layers,
      color: '#8b5cf6',
      trend: 'Active'
    },
    {
      label: 'Squad Members',
      val: teamStats.totalMembers,
      icon: Briefcase,
      color: '#f59e0b',
      trend: 'Live'
    }
    // {
    //   label: 'New This Week',
    //   val: dashboardData?.newThisWeek || 0,
    //   icon: Target,
    //   color: '#10b981',
    //   trend: '+5%'
    // }
  ];

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, backgroundColor: '#F9FAFB', minHeight: '100vh' }}>
      
      {/* ================= HEADER ================= */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={800}>
          Squad & Performance <span style={{ color: 'var(--primary)' }}>Overview</span>
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Real-time insights into teams, members & targets
        </Typography>
      </Box>

      {/* ================= METRIC CARDS ================= */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 5 }}>
        {stats.map((stat, i) => (
          <Box sx={{ flex: '1 1 calc(25% - 12px)', minWidth: '250px' }} key={i}>
            <Card sx={{ p: 2.5, borderRadius: 3, border: '1px solid #E5E7EB' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Box>
                  <Typography fontSize={12} fontWeight={700} color="text.secondary">
                    {stat.label}
                  </Typography>
                  <Typography fontSize={26} fontWeight={800}>
                    {stat.val}
                  </Typography>
                </Box>
                <Box sx={{ p: 1.2, borderRadius: 2, backgroundColor: `${stat.color}22` }}>
                  <stat.icon size={20} color={stat.color} />
                </Box>
              </Box>
              <Box sx={{ mt: 2, display: 'flex', gap: 1, alignItems: 'center' }}>
                <TrendingUp size={14} color="#10b981" />
                <Typography variant="caption">{stat.trend}</Typography>
              </Box>
            </Card>
          </Box>
        ))}
      </Box>

      {/* ================= LEADS TREND ================= */}
      <Card sx={{ p: 3, borderRadius: 3, mb: 5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography fontWeight={800}>Lead Performance Trend</Typography>
          <IconButton size="small"><MoreHorizontal /></IconButton>
        </Box>

        <Box sx={{ height: 360 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dashboardData?.trendData || []}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area dataKey="leads" stroke="#6366f1" fill="#6366f144" />
              <Area dataKey="conversions" stroke="#10b981" fill="#10b98144" />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </Card>

      <Box sx={{ mt: 6, display: 'flex', gap: 3, flexWrap: 'wrap' }}>

  {/* BAR CHART */}
  <Box sx={{ flex: '1 1 48%', minWidth: '400px' }}>
    <Card sx={{ p: 3, borderRadius: 3, minHeight: 420, height: '100%' }}>
      <Typography fontWeight={800} mb={1}>
        Squad Targets
      </Typography>
      <Typography variant="caption" color="text.secondary">
        Department-wise target distribution
      </Typography>

      <Box sx={{ height: 320, mt: 3 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={teamStats.deptTargetData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="dept" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="target" fill="#8b5cf6" barSize={60} radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </Card>
  </Box>

  {/* PIE CHART */}
  <Box sx={{ flex: '1 1 48%', minWidth: '400px' }}>
    <Card sx={{ p: 3, borderRadius: 3, minHeight: 420, height: '100%' }}>
      <Typography fontWeight={800} mb={1}>
        Member Allocation
      </Typography>
      <Typography variant="caption" color="text.secondary">
        Team-wise member strength
      </Typography>

      <Box sx={{ height: 320, mt: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={teamStats.teamMemberDistribution}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={85}
              outerRadius={125}
              paddingAngle={6}
            >
              {teamStats.teamMemberDistribution.map((_: any, i: number) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    </Card>
  </Box>

</Box>  </Box>
  );
}
