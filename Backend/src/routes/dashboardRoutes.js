const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const Lead = require("../models/Lead");

router.get("/", protect, async (req, res) => {
  try {
    // 1. Total Leads count
    const totalLeads = await Lead.countDocuments({ assignedTo: req.user.id });

    // 2. New leads this week
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const newThisWeek = await Lead.countDocuments({ 
      assignedTo: req.user.id, 
      createdAt: { $gte: oneWeekAgo } 
    });

    // 3. Conversion Rate
    const convertedLeads = await Lead.countDocuments({ assignedTo: req.user.id, status: "Converted" });
    const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : 0;

    // 4. REAL-TIME TREND DATA (Last 6 Months Aggregation)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1); // Mahine ki shuruat se

    const rawTrendData = await Lead.aggregate([
      {
        $match: {
          assignedTo: req.user._id, // Filter for logged in user
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: { 
            month: { $month: "$createdAt" }, 
            year: { $year: "$createdAt" } 
          },
          leads: { $sum: 1 },
          conversions: { 
            $sum: { $cond: [{ $eq: ["$status", "Converted"] }, 1, 0] } 
          }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    // Mahino ke naam map karna (formatting)
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const trendData = rawTrendData.map(item => ({
      month: monthNames[item._id.month - 1],
      leads: item.leads,
      conversions: item.conversions
    }));

    // 5. SOURCE DATA (Real counts from DB)
    const rawSourceData = await Lead.aggregate([
      { $match: { assignedTo: req.user._id } },
      { $group: { _id: "$source", value: { $sum: 1 } } }
    ]);
    const sourceData = rawSourceData.map(item => ({
      name: item._id || "Unknown",
      value: item.value
    }));

    res.json({
      totalLeads,
      newThisWeek,
      conversionRate: Number(conversionRate),
      revenue: convertedLeads * 10, // Example: Har converted lead par $10 revenue
      trendData,
      sourceData
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;