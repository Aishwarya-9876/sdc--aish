const express = require("express");
const Opportunity = require("../models/Opportunity");

const router = express.Router();

router.get("/", async (_req, res) => {
  const opportunities = await Opportunity.find().sort({ createdAt: -1 });
  res.json(opportunities);
});

router.post("/", async (req, res) => {
  try {
    const payload = req.body;
    const opportunity = await Opportunity.create({
      ...payload,
      requiredSkills: (payload.requiredSkills || []).filter(Boolean)
    });
    res.status(201).json(opportunity);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
