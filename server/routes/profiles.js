const express = require("express");
const Profile = require("../models/Profile");

const router = express.Router();

router.get("/", async (_req, res) => {
  const profiles = await Profile.find().sort({ createdAt: -1 });
  res.json(profiles);
});

router.post("/", async (req, res) => {
  try {
    const payload = req.body;
    const profile = await Profile.create({
      ...payload,
      skills: (payload.skills || []).filter(Boolean),
      interests: (payload.interests || []).filter(Boolean),
      projects: (payload.projects || []).filter(Boolean)
    });
    res.status(201).json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const payload = req.body;
    const updated = await Profile.findByIdAndUpdate(
      req.params.id,
      {
        ...payload,
        skills: (payload.skills || []).filter(Boolean),
        interests: (payload.interests || []).filter(Boolean),
        projects: (payload.projects || []).filter(Boolean)
      },
      { new: true, runValidators: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
