const express = require("express");
const Project = require("../models/Project");

const router = express.Router();

router.get("/", async (_req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
});

router.post("/", async (req, res) => {
  try {
    const payload = req.body;
    const project = await Project.create({
      ...payload,
      techStack: (payload.techStack || []).filter(Boolean),
      collaborators: (payload.collaborators || []).filter(Boolean)
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id/collaborators", async (req, res) => {
  try {
    const { collaborator } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    if (collaborator && !project.collaborators.includes(collaborator)) {
      project.collaborators.push(collaborator);
    }
    await project.save();
    res.json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
