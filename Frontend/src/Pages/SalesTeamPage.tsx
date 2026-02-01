import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "../api/axios";
import { 
  Trash2, ArrowLeft, Edit3, Plus, 
  Wallet, TrendingDown, CircleDollarSign, CalendarDays
} from "lucide-react";
import { 
  Typography, Box, Stack, Container, Card, 
  Button, LinearProgress, IconButton, TextField, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Modal, Fade, Backdrop, Grid
} from "@mui/material";

interface Expense { _id: string; name: string; amount: number; date: string; }
interface Budget { _id: string; name: string; amount: number; category: string; }

const SalesTeamPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [budget, setBudget] = useState<Budget | null>(null);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [newExpense, setNewExpense] = useState({ name: "", amount: "" });
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const activeThemeColor = localStorage.getItem("crm-theme") === "midnight-gold" ? "#fbbf24" : "#06b6d4";
  const activeGradient = "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)";

  // Is function se hum Budget Page ka data (Clothing & 200) fetch karenge
  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      // 1. Fetching specific Budget (e.g., Clothing, 200)
      const resBudget = await axios.get(`/api/leads/${id}`, { headers });
      setBudget(resBudget.data);

      // 2. Fetching all expenses for this specific budget
      const resTx = await axios.get(`/api/transactions?budgetId=${id}`, { headers });
      setExpenses(resTx.data.transactions || []);
    } catch (err) {
      console.error("Error loading data:", err);
    }
  }, [id]);

  useEffect(() => {
    if (id) fetchData();
  }, [id, fetchData]);

  useEffect(() => {
    if (location.state?.newTransaction) {
      setNewExpense({
        name: location.state.newTransaction.name,
        amount: location.state.newTransaction.amount.toString()
      });
      setOpenModal(true);
      // Clear the state to prevent re-opening on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleSave = async () => {
    if (!newExpense.name || !newExpense.amount) return;
    const token = localStorage.getItem("token");
    const payload = {
      name: newExpense.name,
      amount: Number(newExpense.amount),
      budgetId: id,
      category: budget?.category || "General"
    };

    try {
      let response;
      if (editingExpense) {
        response = await axios.put(`/api/transactions/${editingExpense._id}`, payload, { headers: { Authorization: `Bearer ${token}` } });
      } else {
        response = await axios.post("/api/transactions", payload, { headers: { Authorization: `Bearer ${token}` } });
      }
      if (response.data.success) {
        alert(editingExpense ? "Expense updated successfully!" : "Expense added successfully!");
        setOpenModal(false);
        setNewExpense({ name: "", amount: "" });
        setEditingExpense(null);
        fetchData();
      } else {
        alert("Failed: " + response.data.message);
      }
    } catch (err: any) {
      console.error(err);
      alert("Error: " + (err.response?.data?.message || err.message));
    }
  };

  // UI Calculations
  const totalSpent = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
  const remaining = (budget?.amount || 0) - totalSpent;
  const progress = (budget?.amount || 0) > 0 ? (totalSpent / budget!.amount) * 100 : 0;

  return (
    <Box sx={{ minHeight: "100vh", py: 4, background: "#020617", color: '#fff' }}>
      <Container maxWidth="lg">
        
        <Button startIcon={<ArrowLeft />} onClick={() => navigate(-1)} sx={{ color: '#94a3b8', mb: 3 }}>
          Back to Budget List
        </Button>

        {/* --- MAIN CARD: Dikhayega Clothing aur ₹200 --- */}
        <Card sx={{ 
          p: 4, borderRadius: 8, background: activeGradient, border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: `0 20px 40px rgba(0,0,0,0.4)`, mb: 5
        }}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={4}>
            <Box flex={1}>
              <Typography variant="overline" sx={{ color: activeThemeColor, fontWeight: 900, letterSpacing: 2 }}>
                BUDGET SUMMARY
              </Typography>
              {/* Yahan 'Clothing' dikhega */}
              <Typography variant="h3" fontWeight={900} sx={{ mb: 1 }}>{budget?.name || "Loading..."}</Typography>
              
              <Grid container spacing={3} sx={{ mt: 2 }}>
                <Grid item xs={4}>
                  <Typography variant="caption" sx={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Wallet size={14}/> TOTAL BUDGET
                  </Typography>
                  {/* Yahan '200' dikhega */}
                  <Typography variant="h5" fontWeight={800}>₹{budget?.amount || 0}</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="caption" sx={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <TrendingDown size={14} color="#ef4444"/> SPENT
                  </Typography>
                  <Typography variant="h5" fontWeight={800} sx={{ color: '#ef4444' }}>₹{totalSpent}</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="caption" sx={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CircleDollarSign size={14} color="#10b981"/> REMAINING
                  </Typography>
                  <Typography variant="h5" fontWeight={800} sx={{ color: '#10b981' }}>₹{remaining}</Typography>
                </Grid>
              </Grid>
            </Box>

            <Box sx={{ minWidth: { md: 300 }, textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Button 
                variant="contained" startIcon={<Plus />} 
                onClick={() => { setEditingExpense(null); setNewExpense({name:"", amount:""}); setOpenModal(true); }}
                sx={{ bgcolor: activeThemeColor, color: '#000', fontWeight: 900, px: 4, py: 1.5, borderRadius: 4, mb: 2 }}
              >
                Add Expense
              </Button>
              <Box>
                <Stack direction="row" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" fontWeight={700}>Spent Percentage</Typography>
                  <Typography variant="body2" fontWeight={900}>{progress.toFixed(1)}%</Typography>
                </Stack>
                <LinearProgress 
                  variant="determinate" value={Math.min(progress, 100)} 
                  sx={{ height: 10, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.1)', '& .MuiLinearProgress-bar': { bgcolor: activeThemeColor } }} 
                />
              </Box>
            </Box>
          </Stack>
        </Card>

        {/* --- TABLE: Saare Expenses niche dikhenge --- */}
        <Typography variant="h6" fontWeight={800} sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <CalendarDays size={20} color={activeThemeColor}/> All Transactions
        </Typography>

        <TableContainer component={Paper} sx={{ bgcolor: '#0f172a', borderRadius: 6, border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
          <Table>
            <TableHead sx={{ bgcolor: 'rgba(255,255,255,0.02)' }}>
              <TableRow>
                <TableCell sx={{ color: '#64748b', fontWeight: 800 }}>EXPENSE NAME</TableCell>
                <TableCell sx={{ color: '#64748b', fontWeight: 800 }}>AMOUNT</TableCell>
                <TableCell sx={{ color: '#64748b', fontWeight: 800 }}>DATE</TableCell>
                <TableCell align="right" sx={{ color: '#64748b', fontWeight: 800 }}>ACTION</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {expenses.length > 0 ? expenses.map((exp) => (
                <TableRow key={exp._id}>
                  <TableCell sx={{ color: '#fff', fontWeight: 600 }}>{exp.name}</TableCell>
                  <TableCell sx={{ color: activeThemeColor, fontWeight: 800 }}>₹{exp.amount}</TableCell>
                  <TableCell sx={{ color: '#94a3b8' }}>{new Date(exp.date).toLocaleDateString()}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => { setEditingExpense(exp); setNewExpense({ name: exp.name, amount: exp.amount.toString() }); setOpenModal(true); }} sx={{ color: '#64748b' }}><Edit3 size={18}/></IconButton>
                    <IconButton onClick={async () => { if(confirm("Delete?")) { const token = localStorage.getItem("token"); await axios.delete(`/api/transactions/${exp._id}`, { headers: { Authorization: `Bearer ${token}` } }); fetchData(); } }} sx={{ color: '#ef4444' }}><Trash2 size={18}/></IconButton>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={4} align="center" sx={{ py: 6, color: '#475569' }}>No expenses found.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* --- MODAL: Add Expense --- */}
        <Modal open={openModal} onClose={() => setOpenModal(false)}>
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', bgcolor: '#0f172a', p: 4, borderRadius: 8, width: 380, border: '1px solid rgba(255,255,255,0.1)' }}>
            <Typography variant="h6" fontWeight={900} mb={3}>Add New Spend</Typography>
            <Stack spacing={3}>
              <TextField fullWidth label="Expense Name" value={newExpense.name} onChange={(e) => setNewExpense({...newExpense, name: e.target.value})} sx={inputStyles} />
              <TextField fullWidth label="Amount" type="number" value={newExpense.amount} onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})} sx={inputStyles} />
              <Button fullWidth variant="contained" onClick={handleSave} sx={{ py: 1.5, borderRadius: 4, bgcolor: activeThemeColor, color: '#000', fontWeight: 900 }}>Save Expense</Button>
            </Stack>
          </Box>
        </Modal>

      </Container>
    </Box>
  );
};

const inputStyles = {
  '& .MuiOutlinedInput-root': {
    color: '#fff', borderRadius: '12px', bgcolor: 'rgba(255,255,255,0.03)',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
  },
  '& .MuiInputLabel-root': { color: '#64748b' },
};

export default SalesTeamPage;