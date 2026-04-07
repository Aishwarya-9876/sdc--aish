const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const Project = require("./models/Project");
const Opportunity = require("./models/Opportunity");
const Profile = require("./models/Profile");
const profileRoutes = require("./routes/profiles");
const projectRoutes = require("./routes/projects");
const opportunityRoutes = require("./routes/opportunities");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/profiles", profileRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/opportunities", opportunityRoutes);

app.get("/api/feed", async (_req, res) => {
  const [projects, opportunities, profiles] = await Promise.all([
    Project.find().sort({ createdAt: -1 }).limit(5),
    Opportunity.find().sort({ createdAt: -1 }).limit(5),
    Profile.find().sort({ createdAt: -1 }).limit(5)
  ]);

  const feedItems = [
    ...projects.map((item) => ({
      type: "project",
      title: item.name,
      subtitle: `Owner: ${item.owner}`,
      createdAt: item.createdAt,
      meta: item.status
    })),
    ...opportunities.map((item) => ({
      type: "opportunity",
      title: item.title,
      subtitle: item.type,
      createdAt: item.createdAt,
      meta: item.postedBy
    })),
    ...profiles.map((item) => ({
      type: "profile",
      title: item.name,
      subtitle: item.title || "Student Developer",
      createdAt: item.createdAt,
      meta: `${item.skills.length} skills`
    }))
  ]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 12);

  res.json(feedItems);
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, message: "BuildSpace API running" });
});

const mongoUri =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/buildspace";

mongoose
  .connect(mongoUri)
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
