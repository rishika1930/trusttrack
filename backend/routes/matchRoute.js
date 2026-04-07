const express = require("express");
const router = express.Router();
const LostItem = require("../models/LostItem");
const FoundItem = require("../models/FoundItem");

router.post("/", async (req, res) => {
  try {
    const { name, category, color, brand } = req.body;

    const foundItems = await FoundItem.find();

    let matchedItem = null;

    for (let item of foundItems) {
      let matchCount = 0;

      if (item.name === name) matchCount++;
      if (item.category === category) matchCount++;
      if (item.color === color) matchCount++;
      if (item.brand === brand) matchCount++;

      if (matchCount >= 2) {
        matchedItem = item;
        break;
      }
    }

    if (matchedItem) {
      return res.json({ matched: true, item: matchedItem });
    } else {
      return res.json({ matched: false });
    }

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;