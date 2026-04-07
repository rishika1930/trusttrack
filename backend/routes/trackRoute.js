const express = require("express");
const router = express.Router();
const LostItem = require("../models/LostItem");

// 🔍 Get item by Case ID
router.get("/:caseId", async (req, res) => {
  try {
    const item = await LostItem.findOne({ caseId: req.params.caseId });

    if (!item) {
      return res.status(404).json({ message: "Case not found" });
    }

    // 🔥 Dummy matching logic
    if (item.location.toLowerCase().includes("kanpur")) {
      item.status = "Matching";
    }

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;