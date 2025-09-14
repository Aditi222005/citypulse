// routes/issueRoutes.js
import express from "express";

import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

// Protect all issue routes
router.use(authenticate);

// Fetch issues reported by the logged-in citizen
router.get("/my-reports", authorize("citizen"), async (req, res) => {
  try {
    const issues = await Issue.find({ reportedBy: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    res.json(issues);
  } catch (err) {
    console.error("Error fetching reports:", err);
    res.status(500).json({ message: "Failed to fetch reports" });
  }
});

export default router;
