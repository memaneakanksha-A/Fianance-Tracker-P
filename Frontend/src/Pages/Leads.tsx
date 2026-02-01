import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 
import {
  Box, Typography, TextField, Button, Select, MenuItem, Modal,
  InputLabel, FormControl, IconButton, Stack, Grid, 
  Container, Card, Avatar, Paper, Divider
} from "@mui/material";
import {
  Plus, Trash2, Edit3, Wallet, ShoppingBag, Car, Tv, 
  Home, X, PieChart, Utensils, HeartPulse, GraduationCap, Briefcase, Tag, ExternalLink
} from "lucide-react";

const activeThemeColor = localStorage.getItem("crm-theme") === "midnight-gold" ? "#fbbf24" : "#06b6d4";
const activeGradient = localStorage.getItem("crm-theme") === "midnight-gold" 
  ? "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)" 
  : "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)";

const Leads: React.FC = () => {
  const navigate = useNavigate();
  const [leads, setLeads] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [customCategories, setCustomCategories] = useState<string[]>(() => {
    const saved = localStorage.getItem("custom-categories");
    return saved ? JSON.parse(saved) : ["Rent", "Travel", "Subscription"];
  });
  const [newCatInput, setNewCatInput] = useState("");

  const token = localStorage.getItem("token");
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const categoryIcons: Record<string, any> = {
    "Shopping": <ShoppingBag size={18} />,
    "Home": <Home size={18} />,
    "Bills": <Tag size={18} />,
    "Car": <Car size={18} />,
    "Entertainment": <Tv size={18} />,
    "Food": <Utensils size={18} />,
    "Health": <HeartPulse size={18} />,
    "Education": <GraduationCap size={18} />,
    "Salary": <Wallet size={18} />,
    "Business": <Briefcase size={18} />
  };

  const allCategories = [...Object.keys(categoryIcons), ...customCategories];

  const [newTransaction, setNewTransaction] = useState({
    name: "", amount: "", category: "Shopping", date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    localStorage.setItem("custom-categories", JSON.stringify(customCategories));
  }, [customCategories]);

  const fetchLeads = async () => {
    try {
      const res = await fetch(`${API_URL}/api/leads`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data?.leads) setLeads(data.leads);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchLeads(); }, []);

  const handleSave = async () => {
    if (!newTransaction.name || !newTransaction.amount) return;

    // Find the lead by category
    const lead = leads.find(l => l.category === newTransaction.category);
    if (!lead) {
      alert("No budget found for this category. Please create a budget first.");
      return;
    }

    // Navigate to expense page with transaction data
    navigate(`/dashboard/sales-team/${lead._id}`, {
      state: { newTransaction: { ...newTransaction, amount: Number(newTransaction.amount) } }
    });
  };

  const handleClose = () => {
    setShowAddModal(false);
    setNewTransaction({ name: "", amount: "", category: "Shopping", date: new Date().toISOString().split('T')[0] });
  };

  const addCategoryUI = () => {
    if (newCatInput.trim() && !allCategories.includes(newCatInput)) {
      setCustomCategories([...customCategories, newCatInput.trim()]);
      setNewCatInput("");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", py: 4, background: "#020617", color: '#fff' }}>
      <Container maxWidth="lg">
        
        {/* HEADER */}
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={3} sx={{ mb: 4 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ background: activeGradient, width: 50, height: 50 }}>
              <PieChart size={28} />
            </Avatar>
            <Box>
              <Typography variant="h4" fontWeight={900}>Finance Pro</Typography>
              <Typography variant="body2" sx={{ color: '#64748b' }}>Track every ₹ with precision</Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={2}>
             <TextField 
              placeholder="Search..." size="small"
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              sx={inputStyles}
            />
            <Button
              variant="contained" onClick={() => setShowAddModal(true)}
              startIcon={<Plus />}
              sx={{ borderRadius: '12px', background: activeGradient }}
            >
              New Transaction
            </Button>
          </Stack>
        </Stack>

        {/* QUICK CATEGORY MANAGER */}
        <Paper sx={{ p: 2, mb: 4, bgcolor: 'rgba(30, 41, 59, 0.3)', borderRadius: 4, border: '1px solid rgba(255,255,255,0.05)' }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField 
              size="small" placeholder="Add New Category" 
              value={newCatInput} onChange={(e) => setNewCatInput(e.target.value)}
              sx={{ ...inputStyles, maxWidth: 200 }}
            />
            <Button onClick={addCategoryUI} sx={{ color: activeThemeColor }}>Add Tag</Button>
            <Divider orientation="vertical" flexItem sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
            <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto' }}>
              {customCategories.map(c => (
                <Box key={c} sx={{ px: 1.5, py: 0.5, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="caption">{c}</Typography>
                  <X size={12} cursor="pointer" onClick={() => setCustomCategories(customCategories.filter(x => x !== c))} />
                </Box>
              ))}
            </Box>
          </Stack>
        </Paper>

        {/* BUDGET GRID */}
        <Grid container spacing={3}>
          {leads.filter(lead => lead.name.toLowerCase().includes(searchTerm.toLowerCase())).map((lead) => (
            <Grid item xs={12} sm={6} md={4} key={lead._id}>
              <Card
                onClick={() => navigate(`/dashboard/sales-team/${lead._id}`)}
                sx={{
                  borderRadius: 6, bgcolor: '#0f172a', border: '1px solid rgba(255,255,255,0.08)',
                  cursor: 'pointer', transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', borderColor: activeThemeColor }
                }}
              >
                <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.05)', background: `linear-gradient(180deg, ${activeThemeColor}0a 0%, transparent 100%)` }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Avatar sx={{ bgcolor: `${activeThemeColor}15`, color: activeThemeColor }}>
                      {categoryIcons[lead.category] || <Tag size={18} />}
                    </Avatar>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="caption" sx={{ color: '#94a3b8' }}>{lead.category}</Typography>
                      <Typography variant="h5" fontWeight={900}>₹{(lead.amount || 0).toLocaleString()}</Typography>
                    </Box>
                  </Stack>
                </Box>

                <Box sx={{ p: 2 }}>
                  <Typography variant="h6" fontWeight={800}>{lead.name}</Typography>
                  <Typography variant="body2" sx={{ color: '#64748b', mt: 1 }}>{lead.email}</Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* ADD MODAL */}
        <Modal open={showAddModal} onClose={handleClose}>
          <Box sx={{ 
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', 
            p: 4, bgcolor: '#0f172a', width: 380, borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <Typography variant="h6" fontWeight={900} mb={3}>Add Entry</Typography>
            <Stack spacing={2.5}>
              <TextField fullWidth label="Item Name" value={newTransaction.name} onChange={e => setNewTransaction({...newTransaction, name: e.target.value})} sx={inputStyles} />
              <TextField fullWidth label="Amount (₹)" type="number" value={newTransaction.amount} onChange={e => setNewTransaction({...newTransaction, amount: e.target.value})} sx={inputStyles} />
              <FormControl fullWidth sx={inputStyles}>
                <InputLabel>Category</InputLabel>
                <Select label="Category" value={newTransaction.category} onChange={e => setNewTransaction({...newTransaction, category: e.target.value})}>
                  {allCategories.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                </Select>
              </FormControl>
              <Button fullWidth onClick={handleSave} variant="contained" sx={{ py: 1.5, background: activeGradient, borderRadius: '12px' }}>
                Save Transaction
              </Button>
            </Stack>
          </Box>
        </Modal>

      </Container>
    </Box>
  );
};

const inputStyles = {
  '& .MuiOutlinedInput-root': {
    color: '#fff', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
    '&:hover fieldset': { borderColor: activeThemeColor },
    '&.Mui-focused fieldset': { borderColor: activeThemeColor },
  },
  '& .MuiInputLabel-root': { color: '#94a3b8' },
};

export default Leads;